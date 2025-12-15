"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { DisclaimerBanner } from "@/components/disclaimer-banner";
import { ChatBubble, Message } from "@/components/chat-bubble";
import { InputBar } from "@/components/input-bar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";
import { createClient } from "@/lib/supabase/client";
import {
    RefreshCw,
    Trash2,
    Heart,
    AlertCircle,
    Zap,
    Sparkles,
} from "lucide-react";

// Storage key for sessions
const STORAGE_KEY = "harmony-resolver-sessions";

interface Session {
    id: string;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
}

// No credits modal component
function NoCreditsModal({ onClose }: { onClose: () => void }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-soft-lg dark:shadow-glow-pink max-w-md w-full p-6 animate-fade-in-up border border-coral/30 dark:border-[#FF6B9D]/30">
                <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl gradient-blush flex items-center justify-center mx-auto mb-4 shadow-soft dark:shadow-glow-pink">
                        <Zap className="w-8 h-8 text-rose dark:text-[#0F172A]" />
                    </div>
                    <h2 className="text-xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] mb-2">
                        Daily Limit Reached
                    </h2>
                    <p className="text-gray-body dark:text-[#E2E8F0] mb-6">
                        You&apos;ve used all your free sessions for today. Come back tomorrow for
                        more, or upgrade for unlimited access!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Link href="/upgrade" className="flex-1">
                            <Button className="w-full gradient-rose text-white rounded-xl border-0 shadow-warm dark:shadow-glow-pink">
                                <Sparkles className="w-4 h-4 mr-2" />
                                Upgrade Plan
                            </Button>
                        </Link>
                        <Button
                            variant="outline"
                            onClick={onClose}
                            className="flex-1 border-coral/30 dark:border-[#FF6B9D]/30 rounded-xl hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 dark:text-[#F8E8EE]"
                        >
                            Maybe Later
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Typing animation component
function TypingAnimation() {
    return (
        <div className="flex gap-3 max-w-[85%] md:max-w-[75%] mr-auto animate-fade-in">
            <div className="w-9 h-9 rounded-full gradient-blush flex items-center justify-center ring-2 ring-blush dark:ring-[#FF8FAB] ring-offset-2 ring-offset-background flex-shrink-0 shadow-soft dark:shadow-glow-pink">
                <Heart className="w-4 h-4 text-rose dark:text-[#0F172A] fill-rose dark:fill-[#0F172A]" />
            </div>
            <div className="chat-bubble-ai px-5 py-4 shadow-soft dark:shadow-glow-pink">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        <div className="typing-dot" />
                        <div className="typing-dot" />
                        <div className="typing-dot" />
                    </div>
                    <span className="text-sm text-gray-muted dark:text-[#1E293B] italic font-display">
                        Harmony is thinking with love...
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function ResolvePage() {
    const { user, isAuthenticated, credits, deductCredit } = useAuth();
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [sessionId, setSessionId] = useState<string>("");
    const [showWelcome, setShowWelcome] = useState(true);
    const [showNoCredits, setShowNoCredits] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const generateId = useCallback(() => {
        return `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    }, []);

    // Load session from localStorage on mount
    useEffect(() => {
        const savedSessions = localStorage.getItem(STORAGE_KEY);
        if (savedSessions) {
            const sessions: Session[] = JSON.parse(savedSessions);
            if (sessions.length > 0) {
                const latestSession = sessions[sessions.length - 1];
                setSessionId(latestSession.id);
                setMessages(
                    latestSession.messages.map((m) => ({
                        ...m,
                        timestamp: new Date(m.timestamp),
                    }))
                );
                if (latestSession.messages.length > 0) {
                    setShowWelcome(false);
                }
            } else {
                setSessionId(generateId());
            }
        } else {
            setSessionId(generateId());
        }
    }, [generateId]);

    // Scroll to bottom when new messages arrive
    useEffect(() => {
        if (scrollRef.current) {
            const scrollTimeout = setTimeout(() => {
                scrollRef.current?.scrollIntoView({ behavior: "smooth" });
            }, 100);
            return () => clearTimeout(scrollTimeout);
        }
    }, [messages, isLoading]);

    // Save messages to localStorage
    const saveSessionLocal = useCallback((updatedMessages: Message[]) => {
        const savedSessions = localStorage.getItem(STORAGE_KEY);
        let sessions: Session[] = savedSessions ? JSON.parse(savedSessions) : [];

        const existingIndex = sessions.findIndex((s) => s.id === sessionId);
        const sessionData: Session = {
            id: sessionId,
            messages: updatedMessages,
            createdAt:
                existingIndex >= 0
                    ? new Date(sessions[existingIndex].createdAt)
                    : new Date(),
            updatedAt: new Date(),
        };

        if (existingIndex >= 0) {
            sessions[existingIndex] = sessionData;
        } else {
            sessions.push(sessionData);
        }

        if (sessions.length > 10) {
            sessions = sessions.slice(-10);
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    }, [sessionId]);

    // Save session to Supabase for logged-in users
    const saveSessionSupabase = useCallback(async (
        disputeText: string,
        aiResponse: string
    ) => {
        if (!isAuthenticated || !user) return;

        const supabase = createClient();
        try {
            await supabase.from("sessions").insert({
                user_id: user.id,
                dispute_text: disputeText,
                ai_response: aiResponse,
            });
        } catch (error) {
            console.error("Error saving to Supabase:", error);
        }
    }, [isAuthenticated, user]);

    const handleSend = async (content: string) => {
        if (credits <= 0) {
            setShowNoCredits(true);
            return;
        }

        setShowWelcome(false);

        const userMessage: Message = {
            id: `msg-${Date.now()}`,
            role: "user",
            content,
            timestamp: new Date(),
        };

        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        saveSessionLocal(updatedMessages);

        setIsLoading(true);
        try {
            const response = await fetch("/api/resolve", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: content,
                    history: updatedMessages.slice(-6),
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to get response");
            }

            const data = await response.json();

            const aiMessage: Message = {
                id: `msg-${Date.now()}-ai`,
                role: "assistant",
                content: data.response,
                timestamp: new Date(),
            };

            const finalMessages = [...updatedMessages, aiMessage];
            setMessages(finalMessages);
            saveSessionLocal(finalMessages);

            await saveSessionSupabase(content, data.response);
            deductCredit();
        } catch (error) {
            console.error("Error:", error);
            const errorMessage: Message = {
                id: `msg-${Date.now()}-error`,
                role: "assistant",
                content:
                    "I apologize, but I'm having trouble processing your request right now. Please try again. 💕\n\nIf you're in crisis, please reach out to:\n- **988 Suicide & Crisis Lifeline**: Call or text 988\n- **Crisis Text Line**: Text HOME to 741741",
                timestamp: new Date(),
            };
            const finalMessages = [...updatedMessages, errorMessage];
            setMessages(finalMessages);
            saveSessionLocal(finalMessages);
        } finally {
            setIsLoading(false);
        }
    };

    const handleNewSession = () => {
        const newId = generateId();
        setSessionId(newId);
        setMessages([]);
        setShowWelcome(true);
    };

    const handleClearHistory = () => {
        if (confirm("Clear all your chat history? This can't be undone.")) {
            localStorage.removeItem(STORAGE_KEY);
            handleNewSession();
        }
    };

    return (
        <div className="min-h-screen flex flex-col gradient-warm">
            {/* Fixed Header */}
            <Header />

            {/* Spacer for fixed header */}
            <div className="h-14 sm:h-16 flex-shrink-0" />

            {/* Fixed Action Bar */}
            <div className="fixed top-14 sm:top-16 left-0 right-0 z-40 glass border-b border-gray-border dark:border-[#334155]">
                <div className="max-w-3xl mx-auto px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleNewSession}
                        className="h-8 px-3 rounded-lg hover:bg-blush dark:hover:bg-[#FF6B9D]/10 text-xs dark:text-[#E2E8F0]"
                    >
                        <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                        New
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearHistory}
                        className="h-8 px-3 rounded-lg hover:bg-coral/20 dark:hover:bg-[#FF6B9D]/10 text-xs dark:text-[#E2E8F0]"
                    >
                        <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                        Clear
                    </Button>
                </div>
            </div>

            {/* Spacer for fixed action bar */}
            <div className="h-10 sm:h-11 flex-shrink-0" />

            {/* Chat Area */}
            <div className="flex-1 overflow-hidden">
                <ScrollArea className="h-[calc(100vh-180px)] sm:h-[calc(100vh-190px)]">
                    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
                        {/* Welcome Message */}
                        {showWelcome && messages.length === 0 && (
                            <div className="flex flex-col items-center justify-center min-h-[45vh] sm:min-h-[50vh] text-center stagger-children">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl gradient-rose flex items-center justify-center mb-4 sm:mb-6 animate-heartbeat shadow-warm dark:shadow-glow-pink">
                                    <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-white" />
                                </div>
                                <h1 className="text-xl sm:text-3xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] mb-3 sm:mb-4">
                                    Hello, I&apos;m Harmony 💕
                                </h1>
                                <p className="text-sm sm:text-base text-gray-body dark:text-[#E2E8F0] max-w-md mb-6 sm:mb-8 leading-relaxed px-2">
                                    I&apos;m here to help you navigate relationship challenges with
                                    empathy and understanding. Share what&apos;s on your heart, and
                                    I&apos;ll offer loving guidance.
                                </p>

                                {/* Quick Prompts */}
                                <div className="space-y-2 sm:space-y-3 w-full max-w-md px-2">
                                    <p className="text-xs sm:text-sm font-medium text-charcoal dark:text-[#F8E8EE] mb-2">
                                        Try sharing something like:
                                    </p>
                                    <button
                                        onClick={() =>
                                            handleSend(
                                                "My partner and I had a fight about household chores. They feel like they do everything, but I think I contribute equally. How can we talk about this?"
                                            )
                                        }
                                        disabled={isLoading || credits <= 0}
                                        className="w-full p-3 sm:p-4 text-left rounded-xl bg-blush dark:bg-[#1E293B] hover:bg-blush-light dark:hover:bg-[#334155] border border-coral/30 dark:border-[#FF6B9D]/20 transition-smooth text-xs sm:text-sm text-gray-body dark:text-[#E2E8F0] disabled:opacity-50 disabled:cursor-not-allowed shadow-soft"
                                    >
                                        💬 &quot;My partner and I had a fight about chores...&quot;
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleSend(
                                                "I feel like my friend doesn't make time for me anymore. When I bring it up, they get defensive. How should I approach this?"
                                            )
                                        }
                                        disabled={isLoading || credits <= 0}
                                        className="w-full p-3 sm:p-4 text-left rounded-xl bg-white dark:bg-[#1E293B] hover:bg-blush-lighter dark:hover:bg-[#334155] border border-gray-border dark:border-[#334155] transition-smooth text-xs sm:text-sm text-gray-body dark:text-[#E2E8F0] disabled:opacity-50 disabled:cursor-not-allowed shadow-soft"
                                    >
                                        💬 &quot;My friend doesn&apos;t make time for me anymore...&quot;
                                    </button>
                                    <button
                                        onClick={() =>
                                            handleSend(
                                                "My partner and I have different love languages. I need words of affirmation but they show love through acts of service. How do we meet in the middle?"
                                            )
                                        }
                                        disabled={isLoading || credits <= 0}
                                        className="w-full p-3 sm:p-4 text-left rounded-xl bg-blush dark:bg-[#1E293B] hover:bg-blush-light dark:hover:bg-[#334155] border border-coral/30 dark:border-[#FF6B9D]/20 transition-smooth text-xs sm:text-sm text-gray-body dark:text-[#E2E8F0] disabled:opacity-50 disabled:cursor-not-allowed shadow-soft"
                                    >
                                        💬 &quot;My partner and I have different love languages...&quot;
                                    </button>
                                </div>

                                {/* Credits Warning */}
                                {credits <= 5 && credits > 0 && (
                                    <div className="mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl bg-coral/20 dark:bg-[#FF6B9D]/10 border border-coral/30 dark:border-[#FF6B9D]/30 flex items-center gap-3 max-w-md mx-2">
                                        <AlertCircle className="w-5 h-5 text-rose dark:text-[#FF6B9D] flex-shrink-0" />
                                        <p className="text-xs sm:text-sm text-charcoal dark:text-[#F8E8EE]">
                                            You have {credits} session{credits !== 1 ? "s" : ""} remaining.{" "}
                                            <Link href="/upgrade" className="font-medium underline underline-offset-2 text-rose dark:text-[#FF6B9D]">
                                                Upgrade
                                            </Link>{" "}
                                            for more.
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Messages */}
                        <div className="space-y-4 sm:space-y-6">
                            {messages.map((message, index) => (
                                <ChatBubble
                                    key={message.id}
                                    message={message}
                                    isLatest={index === messages.length - 1}
                                />
                            ))}

                            {/* Typing Animation */}
                            {isLoading && <TypingAnimation />}

                            <div ref={scrollRef} className="h-4" />
                        </div>
                    </div>
                </ScrollArea>
            </div>

            {/* Input Area - Fixed at Bottom */}
            <div className="fixed bottom-0 left-0 right-0 z-40 pb-3 sm:pb-4 pt-2 px-3 sm:px-6 bg-gradient-to-t from-white dark:from-[#0F172A] via-white/95 dark:via-[#0F172A]/95 to-transparent">
                <div className="max-w-3xl mx-auto">
                    <InputBar
                        onSend={handleSend}
                        isLoading={isLoading}
                        disabled={credits <= 0}
                        placeholder={
                            credits <= 0
                                ? "Daily limit reached – upgrade for more! 💕"
                                : "Share what's on your heart..."
                        }
                    />
                </div>
            </div>

            {/* Disclaimer Banner - Hidden on mobile to prevent overlap */}
            <div className="hidden sm:block">
                <DisclaimerBanner />
            </div>

            {/* No Credits Modal */}
            {showNoCredits && (
                <NoCreditsModal onClose={() => setShowNoCredits(false)} />
            )}
        </div>
    );
}
