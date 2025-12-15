"use client";

import { useState } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Loader2, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

type AuthMode = "signin" | "signup";

export function AuthForm() {
    const [mode, setMode] = useState<AuthMode>("signin");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { signIn, signUp } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }

        if (mode === "signup" && password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        setIsSubmitting(true);

        try {
            if (mode === "signin") {
                const { error } = await signIn(email, password);
                if (error) {
                    setError(error.message);
                } else {
                    window.location.href = "/resolve";
                }
            } else {
                const { error } = await signUp(email, password);
                if (error) {
                    setError(error.message);
                } else {
                    setSuccess(
                        "Check your email to confirm your account! You can close this tab."
                    );
                }
            }
        } catch (err) {
            setError("An unexpected error occurred");
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 gradient-warm">
            <Card className="w-full max-w-md shadow-warm dark:shadow-glow-pink border-coral/20 dark:border-[#FF6B9D]/20 rounded-2xl bg-white dark:bg-[#1E293B]">
                <CardHeader className="text-center space-y-4 pb-2">
                    <Link href="/" className="inline-flex items-center justify-center gap-2 mx-auto">
                        <div className="w-12 h-12 rounded-xl gradient-rose flex items-center justify-center shadow-warm dark:shadow-glow-pink">
                            <Heart className="w-6 h-6 text-white fill-white" />
                        </div>
                    </Link>
                    <div>
                        <CardTitle className="text-2xl font-sans font-bold text-charcoal dark:text-[#F8E8EE]">
                            {mode === "signin" ? "Welcome Back 💕" : "Join Harmony"}
                        </CardTitle>
                        <CardDescription className="text-gray-muted dark:text-[#94A3B8] mt-2">
                            {mode === "signin"
                                ? "Sign in to access your session history"
                                : "Create an account to save your sessions"}
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-charcoal dark:text-[#F8E8EE]" htmlFor="email">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-muted dark:text-[#94A3B8]" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="pl-10 rounded-xl border-gray-border dark:border-[#334155] bg-white dark:bg-[#0F172A] text-charcoal dark:text-[#F8E8EE] placeholder:text-gray-muted dark:placeholder:text-[#94A3B8] focus:border-rose dark:focus:border-[#FF6B9D] focus:ring-rose dark:focus:ring-[#FF6B9D]"
                                    disabled={isSubmitting}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-charcoal dark:text-[#F8E8EE]" htmlFor="password">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-muted dark:text-[#94A3B8]" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-10 rounded-xl border-gray-border dark:border-[#334155] bg-white dark:bg-[#0F172A] text-charcoal dark:text-[#F8E8EE] placeholder:text-gray-muted dark:placeholder:text-[#94A3B8] focus:border-rose dark:focus:border-[#FF6B9D] focus:ring-rose dark:focus:ring-[#FF6B9D]"
                                    disabled={isSubmitting}
                                />
                            </div>
                        </div>

                        {mode === "signup" && (
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-charcoal dark:text-[#F8E8EE]" htmlFor="confirmPassword">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-muted dark:text-[#94A3B8]" />
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="pl-10 rounded-xl border-gray-border dark:border-[#334155] bg-white dark:bg-[#0F172A] text-charcoal dark:text-[#F8E8EE] placeholder:text-gray-muted dark:placeholder:text-[#94A3B8] focus:border-rose dark:focus:border-[#FF6B9D] focus:ring-rose dark:focus:ring-[#FF6B9D]"
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="p-3 rounded-xl bg-mint/50 dark:bg-[#10B981]/10 border border-mint-dark/30 dark:border-[#10B981]/30 text-charcoal dark:text-[#10B981] text-sm flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-rose dark:text-[#FF6B9D]" />
                                {success}
                            </div>
                        )}

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full gradient-rose text-white rounded-xl py-6 text-base font-medium transition-smooth border-0 shadow-warm dark:shadow-glow-pink"
                        >
                            {isSubmitting ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    {mode === "signin" ? "Sign In" : "Create Account"}
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-muted dark:text-[#94A3B8]">
                            {mode === "signin" ? (
                                <>
                                    Don&apos;t have an account?{" "}
                                    <button
                                        onClick={() => {
                                            setMode("signup");
                                            setError("");
                                            setSuccess("");
                                        }}
                                        className="text-rose dark:text-[#FF6B9D] hover:text-rose-dark font-medium underline underline-offset-2 transition-smooth"
                                    >
                                        Sign up
                                    </button>
                                </>
                            ) : (
                                <>
                                    Already have an account?{" "}
                                    <button
                                        onClick={() => {
                                            setMode("signin");
                                            setError("");
                                            setSuccess("");
                                        }}
                                        className="text-rose dark:text-[#FF6B9D] hover:text-rose-dark font-medium underline underline-offset-2 transition-smooth"
                                    >
                                        Sign in
                                    </button>
                                </>
                            )}
                        </p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-border dark:border-[#334155]">
                        <Link href="/resolve">
                            <Button
                                variant="outline"
                                className="w-full border-coral/30 dark:border-[#FF6B9D]/30 text-charcoal dark:text-[#F8E8EE] hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 rounded-xl py-5"
                            >
                                Continue as Guest
                                <span className="text-xs text-gray-muted dark:text-[#94A3B8] ml-2">(20 free sessions)</span>
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
