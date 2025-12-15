"use client";

import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, LogOut, History, CreditCard, Settings, AlertCircle, Heart } from "lucide-react";
import Link from "next/link";

export function UserMenu() {
    const { user, isAuthenticated, isSupabaseReady, signOut, credits } = useAuth();

    if (!isSupabaseReady) {
        return (
            <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-gray-border dark:border-[#334155] text-gray-muted dark:text-[#94A3B8] cursor-not-allowed opacity-60 px-2 sm:px-3 h-8 sm:h-9"
                disabled
                title="Sign in requires configuration"
            >
                <AlertCircle className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Guest Mode</span>
            </Button>
        );
    }

    if (!isAuthenticated) {
        return (
            <Link href="/auth">
                <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-coral/30 dark:border-[#FF6B9D]/40 text-charcoal dark:text-[#F8E8EE] hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 px-2 sm:px-3 h-8 sm:h-9"
                >
                    <User className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Sign In</span>
                </Button>
            </Link>
        );
    }

    const initials = user?.email?.substring(0, 2).toUpperCase() || "U";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    className="relative h-8 w-8 sm:h-10 sm:w-10 rounded-full ring-2 ring-rose/50 dark:ring-[#FF6B9D]/60 ring-offset-1 sm:ring-offset-2 ring-offset-background hover:ring-rose dark:hover:ring-[#FF6B9D] transition-smooth p-0"
                >
                    <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                        <AvatarFallback className="gradient-rose text-white font-medium text-xs sm:text-sm">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-56 rounded-xl border-coral/20 dark:border-[#FF6B9D]/20 dark:bg-[#1E293B] shadow-warm"
            >
                <div className="px-3 py-2">
                    <p className="text-sm font-medium text-charcoal dark:text-[#F8E8EE] truncate">
                        {user?.email}
                    </p>
                    <p className="text-xs text-gray-muted dark:text-[#94A3B8] mt-0.5 flex items-center gap-1">
                        <Heart className="w-3 h-3 text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D]" />
                        {credits} credits remaining
                    </p>
                </div>
                <DropdownMenuSeparator className="bg-gray-border dark:bg-[#334155]" />
                <DropdownMenuItem asChild className="dark:focus:bg-[#FF6B9D]/10">
                    <Link
                        href="/history"
                        className="flex items-center gap-2 cursor-pointer dark:text-[#E2E8F0]"
                    >
                        <History className="w-4 h-4" />
                        Session History
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="dark:focus:bg-[#FF6B9D]/10">
                    <Link
                        href="/upgrade"
                        className="flex items-center gap-2 cursor-pointer dark:text-[#E2E8F0]"
                    >
                        <CreditCard className="w-4 h-4" />
                        Upgrade Plan
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="dark:focus:bg-[#FF6B9D]/10">
                    <Link
                        href="/settings"
                        className="flex items-center gap-2 cursor-pointer dark:text-[#E2E8F0]"
                    >
                        <Settings className="w-4 h-4" />
                        Settings
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-border dark:bg-[#334155]" />
                <DropdownMenuItem
                    onClick={() => signOut()}
                    className="text-destructive focus:text-destructive cursor-pointer"
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
