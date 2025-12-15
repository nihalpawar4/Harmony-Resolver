"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { CreditDisplay } from "@/components/credit-display";
import { useAuth } from "@/components/providers/auth-provider";
import { Heart, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
    const pathname = usePathname();
    const { credits } = useAuth();
    const isResolvePage = pathname === "/resolve";
    const isLandingPage = pathname === "/";

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-border dark:border-[#334155]">
            <div className="max-w-6xl mx-auto px-3 sm:px-6">
                <div className="flex items-center justify-between h-14 sm:h-16">
                    {/* Left Side */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        {isResolvePage && (
                            <Link href="/">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full hover:bg-blush dark:hover:bg-[#FF6B9D]/20"
                                >
                                    <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-charcoal dark:text-[#F8E8EE]" />
                                </Button>
                            </Link>
                        )}

                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-rose flex items-center justify-center group-hover:scale-105 transition-smooth shadow-warm dark:shadow-glow-pink">
                                <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
                            </div>
                            <div className={cn("hidden", !isResolvePage && "sm:block")}>
                                <h1 className="font-sans text-lg font-semibold text-charcoal dark:text-[#F8E8EE] leading-tight">
                                    Harmony Resolver
                                </h1>
                                <p className="text-xs text-gray-muted dark:text-[#94A3B8] -mt-0.5">
                                    Find peace in your relationships
                                </p>
                            </div>
                        </Link>
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-1.5 sm:gap-3">
                        {/* Credits (show on resolve page or when not on landing) */}
                        {!isLandingPage && (
                            <Link href="/upgrade">
                                <CreditDisplay credits={credits} />
                            </Link>
                        )}

                        {/* Theme Toggle */}
                        <ThemeToggle />

                        {/* User Menu / Sign In */}
                        <UserMenu />

                        {/* CTA Button (landing page only) */}
                        {isLandingPage && (
                            <Link href="/resolve" className="hidden sm:block">
                                <Button className="gradient-rose text-white rounded-xl px-5 border-0 shadow-warm hover:shadow-soft-lg dark:shadow-glow-pink transition-smooth">
                                    <Sparkles className="w-4 h-4 mr-2" />
                                    Start Healing
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
