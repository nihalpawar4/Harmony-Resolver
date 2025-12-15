"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { useAuth } from "@/components/providers/auth-provider";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Calendar,
    ArrowRight,
    Trash2,
    Search,
    Loader2,
    History,
    Lock,
    Heart,
} from "lucide-react";
import { DisclaimerBanner } from "@/components/disclaimer-banner";
import { createClient } from "@/lib/supabase/client";
import { ChatSession } from "@/lib/types";

interface LocalSession {
    id: string;
    messages: Array<{
        role: "user" | "assistant";
        content: string;
        timestamp: string;
    }>;
    createdAt: string;
    updatedAt: string;
}

const STORAGE_KEY = "harmony-resolver-sessions";

export default function HistoryPage() {
    const { user, isAuthenticated, isLoading: authLoading } = useAuth();
    const [sessions, setSessions] = useState<(ChatSession | LocalSession)[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const loadSessions = async () => {
            setIsLoading(true);

            if (isAuthenticated && user) {
                const supabase = createClient();
                try {
                    const { data, error } = await supabase
                        .from("sessions")
                        .select("*")
                        .eq("user_id", user.id)
                        .order("created_at", { ascending: false });

                    if (!error && data) {
                        setSessions(data);
                    }
                } catch (error) {
                    console.error("Error loading sessions:", error);
                }
            } else if (!authLoading) {
                const savedSessions = localStorage.getItem(STORAGE_KEY);
                if (savedSessions) {
                    const parsed: LocalSession[] = JSON.parse(savedSessions);
                    setSessions(parsed.reverse());
                }
            }

            setIsLoading(false);
        };

        if (!authLoading) {
            loadSessions();
        }
    }, [isAuthenticated, user, authLoading]);

    const filteredSessions = sessions.filter((session) => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();

        if ("dispute_text" in session) {
            return (
                session.dispute_text.toLowerCase().includes(query) ||
                session.ai_response.toLowerCase().includes(query)
            );
        } else {
            return session.messages.some((msg) =>
                msg.content.toLowerCase().includes(query)
            );
        }
    });

    const handleDelete = async (sessionId: string) => {
        if (!confirm("Are you sure you want to delete this session?")) return;

        if (isAuthenticated && user) {
            const supabase = createClient();
            await supabase.from("sessions").delete().eq("id", sessionId);
        } else {
            const savedSessions = localStorage.getItem(STORAGE_KEY);
            if (savedSessions) {
                const parsed: LocalSession[] = JSON.parse(savedSessions);
                const filtered = parsed.filter((s) => s.id !== sessionId);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
            }
        }

        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }).format(date);
    };

    const getPreview = (session: ChatSession | LocalSession) => {
        if ("dispute_text" in session) {
            return session.dispute_text.substring(0, 150) + "...";
        } else {
            const userMessage = session.messages.find((m) => m.role === "user");
            return userMessage
                ? userMessage.content.substring(0, 150) + "..."
                : "No preview available";
        }
    };

    const getDate = (session: ChatSession | LocalSession) => {
        if ("created_at" in session) {
            return session.created_at;
        } else {
            return session.createdAt;
        }
    };

    if (authLoading || isLoading) {
        return (
            <div className="min-h-screen gradient-warm">
                <Header />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <Loader2 className="w-8 h-8 text-rose dark:text-[#FF6B9D] animate-spin" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen gradient-warm">
            <Header />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-xl gradient-blush flex items-center justify-center shadow-soft dark:shadow-glow-pink">
                            <History className="w-6 h-6 text-rose dark:text-[#0F172A]" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-sans font-bold text-charcoal dark:text-[#F8E8EE]">
                                Session History 💕
                            </h1>
                            <p className="text-gray-muted dark:text-[#94A3B8]">
                                {isAuthenticated
                                    ? "Your saved love guidance sessions"
                                    : "Sessions saved on this device"}
                            </p>
                        </div>
                    </div>

                    {!isAuthenticated && (
                        <Card className="mt-4 border-coral/30 dark:border-[#FF6B9D]/30 bg-blush/50 dark:bg-[#FF6B9D]/10">
                            <CardContent className="flex items-center gap-4 py-4">
                                <Lock className="w-5 h-5 text-rose dark:text-[#FF6B9D] flex-shrink-0" />
                                <p className="text-sm text-charcoal dark:text-[#E2E8F0]">
                                    <Link href="/auth" className="font-medium underline underline-offset-2 text-rose dark:text-[#FF6B9D]">
                                        Sign in
                                    </Link>{" "}
                                    to sync your history across devices and never lose your sessions.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {sessions.length > 0 && (
                    <div className="relative mb-6">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-muted dark:text-[#94A3B8]" />
                        <input
                            type="text"
                            placeholder="Search your sessions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-border dark:border-[#334155] bg-white dark:bg-[#1E293B] text-charcoal dark:text-[#F8E8EE] placeholder:text-gray-muted dark:placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-rose dark:focus:ring-[#FF6B9D] focus:border-transparent transition-smooth"
                        />
                    </div>
                )}

                {filteredSessions.length === 0 ? (
                    <Card className="border-coral/20 dark:border-[#FF6B9D]/20 rounded-2xl dark:bg-[#1E293B]">
                        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="w-16 h-16 rounded-2xl gradient-blush flex items-center justify-center mb-4 shadow-soft dark:shadow-glow-pink">
                                <Heart className="w-8 h-8 text-rose dark:text-[#0F172A] fill-rose dark:fill-[#0F172A]" />
                            </div>
                            <h3 className="text-lg font-semibold text-charcoal dark:text-[#F8E8EE] mb-2">
                                {searchQuery ? "No matching sessions" : "No sessions yet"}
                            </h3>
                            <p className="text-gray-muted dark:text-[#94A3B8] mb-6 max-w-sm">
                                {searchQuery
                                    ? "Try adjusting your search query"
                                    : "Start a new conversation to get AI-powered relationship guidance"}
                            </p>
                            <Link href="/resolve">
                                <Button className="gradient-rose text-white rounded-xl border-0 shadow-warm dark:shadow-glow-pink">
                                    Start Your First Session
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ) : (
                    <ScrollArea className="h-[calc(100vh-320px)]">
                        <div className="space-y-4">
                            {filteredSessions.map((session) => (
                                <Card
                                    key={session.id}
                                    className="border-coral/20 dark:border-[#FF6B9D]/20 rounded-2xl hover:shadow-warm dark:hover:shadow-glow-pink transition-smooth group bg-white dark:bg-[#1E293B]"
                                >
                                    <CardHeader className="pb-2">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-2 text-sm text-gray-muted dark:text-[#94A3B8]">
                                                <Calendar className="w-4 h-4" />
                                                {formatDate(getDate(session))}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge
                                                    variant="outline"
                                                    className="border-coral/30 dark:border-[#FF6B9D]/30 text-rose dark:text-[#FF6B9D]"
                                                >
                                                    {"messages" in session
                                                        ? `${session.messages.length} messages`
                                                        : "1 resolution"}
                                                </Badge>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDelete(session.id)}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 hover:bg-coral/20 dark:hover:bg-[#FF6B9D]/10"
                                                >
                                                    <Trash2 className="w-4 h-4 text-gray-muted hover:text-destructive" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-charcoal dark:text-[#E2E8F0] line-clamp-3 mb-4">
                                            {getPreview(session)}
                                        </p>
                                        <Link href={`/resolve?session=${session.id}`}>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="border-coral/30 dark:border-[#FF6B9D]/30 text-charcoal dark:text-[#F8E8EE] hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 rounded-lg"
                                            >
                                                View Full Session
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </ScrollArea>
                )}
            </main>

            <DisclaimerBanner />
        </div>
    );
}
