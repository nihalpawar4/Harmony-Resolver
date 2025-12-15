"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    User,
    Mail,
    LogOut,
    Trash2,
    Shield,
    Bell,
    Heart,
    Loader2,
    AlertTriangle,
} from "lucide-react";

export default function SettingsPage() {
    const { user, isAuthenticated, signOut, isLoading } = useAuth();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleClearLocalData = () => {
        if (
            confirm(
                "This will clear all local session data. Your cloud data (if signed in) will remain. Continue?"
            )
        ) {
            localStorage.removeItem("harmony-resolver-sessions");
            localStorage.removeItem("harmony-resolver-credits");
            localStorage.removeItem("harmony-disclaimer-accepted");
            window.location.reload();
        }
    };

    const handleDeleteAccount = async () => {
        if (
            !confirm(
                "Are you sure you want to delete your account? This action is permanent and cannot be undone."
            )
        ) {
            return;
        }

        setIsDeleting(true);
        try {
            // For now, just sign out
            // TODO: Implement actual account deletion with Supabase
            await signOut();
            window.location.href = "/";
        } catch (error) {
            console.error("Error deleting account:", error);
        } finally {
            setIsDeleting(false);
        }
    };

    if (isLoading) {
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

            <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-xl gradient-blush flex items-center justify-center shadow-soft dark:shadow-glow-pink">
                            <User className="w-6 h-6 text-rose dark:text-[#0F172A]" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-sans font-bold text-charcoal dark:text-[#F8E8EE]">
                                Settings 💕
                            </h1>
                            <p className="text-gray-muted dark:text-[#94A3B8]">Manage your account and preferences</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Account Section */}
                    <Card className="border-coral/20 dark:border-[#FF6B9D]/20 rounded-2xl dark:bg-[#1E293B]">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-charcoal dark:text-[#F8E8EE]">
                                <User className="w-5 h-5 text-rose dark:text-[#FF6B9D]" />
                                Account
                            </CardTitle>
                            <CardDescription className="dark:text-[#94A3B8]">Your account information</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {isAuthenticated ? (
                                <>
                                    <div className="flex items-center justify-between p-4 rounded-xl bg-blush/50 dark:bg-[#FF6B9D]/10 border border-coral/20 dark:border-[#FF6B9D]/20">
                                        <div className="flex items-center gap-3">
                                            <Mail className="w-5 h-5 text-gray-muted dark:text-[#94A3B8]" />
                                            <div>
                                                <p className="text-sm font-medium text-charcoal dark:text-[#F8E8EE]">Email</p>
                                                <p className="text-sm text-gray-muted dark:text-[#94A3B8]">{user?.email}</p>
                                            </div>
                                        </div>
                                        <Badge className="bg-mint dark:bg-[#10B981]/20 text-charcoal dark:text-[#10B981] border-mint-dark/30 dark:border-[#10B981]/30">
                                            Verified
                                        </Badge>
                                    </div>

                                    <Button
                                        variant="outline"
                                        onClick={() => signOut()}
                                        className="w-full border-coral/30 dark:border-[#FF6B9D]/30 rounded-xl hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 dark:text-[#F8E8EE]"
                                    >
                                        <LogOut className="w-4 h-4 mr-2" />
                                        Sign Out
                                    </Button>
                                </>
                            ) : (
                                <div className="text-center py-6">
                                    <p className="text-gray-muted dark:text-[#94A3B8] mb-4">
                                        Sign in to sync your sessions across devices
                                    </p>
                                    <Link href="/auth">
                                        <Button className="gradient-rose text-white rounded-xl border-0 shadow-warm dark:shadow-glow-pink">
                                            <Heart className="w-4 h-4 mr-2 fill-white" />
                                            Sign In
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Notifications Section */}
                    <Card className="border-coral/20 dark:border-[#FF6B9D]/20 rounded-2xl dark:bg-[#1E293B]">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-charcoal dark:text-[#F8E8EE]">
                                <Bell className="w-5 h-5 text-rose dark:text-[#FF6B9D]" />
                                Notifications
                            </CardTitle>
                            <CardDescription className="dark:text-[#94A3B8]">
                                Manage notification preferences
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-blush/30 dark:bg-[#FF6B9D]/5 border border-coral/20 dark:border-[#FF6B9D]/20">
                                <div>
                                    <p className="text-sm font-medium text-charcoal dark:text-[#F8E8EE]">
                                        Email Updates
                                    </p>
                                    <p className="text-xs text-gray-muted dark:text-[#94A3B8]">
                                        Tips and relationship insights
                                    </p>
                                </div>
                                <Badge variant="outline" className="border-coral/30 dark:border-[#FF6B9D]/30 dark:text-[#94A3B8]">Coming Soon</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Privacy Section */}
                    <Card className="border-coral/20 dark:border-[#FF6B9D]/20 rounded-2xl dark:bg-[#1E293B]">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-charcoal dark:text-[#F8E8EE]">
                                <Shield className="w-5 h-5 text-rose dark:text-[#FF6B9D]" />
                                Privacy
                            </CardTitle>
                            <CardDescription className="dark:text-[#94A3B8]">
                                Manage your data and privacy settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Button
                                variant="outline"
                                onClick={handleClearLocalData}
                                className="w-full justify-start border-coral/30 dark:border-[#FF6B9D]/30 rounded-xl hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 dark:text-[#F8E8EE]"
                            >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Clear Local Data
                            </Button>

                            {isAuthenticated && (
                                <Button
                                    variant="outline"
                                    onClick={handleDeleteAccount}
                                    disabled={isDeleting}
                                    className="w-full justify-start text-destructive hover:text-destructive border-destructive/30 hover:bg-destructive/10 rounded-xl"
                                >
                                    {isDeleting ? (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <AlertTriangle className="w-4 h-4 mr-2" />
                                    )}
                                    Delete Account
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    {/* Back Link */}
                    <div className="text-center pt-4">
                        <Link href="/resolve">
                            <Button
                                variant="outline"
                                className="border-coral/30 dark:border-[#FF6B9D]/30 text-charcoal dark:text-[#F8E8EE] hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 rounded-xl"
                            >
                                <Heart className="w-4 h-4 mr-2 text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D]" />
                                Back to Chat
                            </Button>
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
