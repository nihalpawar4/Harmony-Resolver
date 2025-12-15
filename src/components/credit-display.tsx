"use client";

import { Zap, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CreditDisplayProps {
    credits: number;
    maxCredits?: number;
    showUpgradeHint?: boolean;
    size?: "sm" | "md";
}

export function CreditDisplay({
    credits,
    maxCredits = 20,
    showUpgradeHint = true,
    size = "md",
}: CreditDisplayProps) {
    const percentage = Math.min((credits / maxCredits) * 100, 100);
    const isLow = credits <= 5;
    const isEmpty = credits <= 0;

    return (
        <Badge
            variant="outline"
            className={cn(
                "flex items-center gap-2 rounded-full transition-smooth cursor-pointer group",
                "border-rose/30 dark:border-[#FF6B9D]/40 bg-blush/50 dark:bg-[#1E293B] hover:bg-blush dark:hover:bg-[#334155]",
                size === "sm" ? "px-2 py-1" : "px-3 py-1.5",
                isLow && "border-coral/50 dark:border-[#FF6B9D]/60 bg-coral/20 dark:bg-[#FF6B9D]/10 hover:bg-coral/30 dark:hover:bg-[#FF6B9D]/20",
                isEmpty && "border-destructive/50 bg-destructive/10"
            )}
        >
            {isEmpty ? (
                <Zap className={cn("text-destructive", size === "sm" ? "w-3 h-3" : "w-4 h-4")} />
            ) : (
                <Heart className={cn("text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D]", size === "sm" ? "w-3 h-3" : "w-4 h-4")} />
            )}

            <span className={cn("font-medium", size === "sm" ? "text-xs" : "text-sm")}>
                {isEmpty ? (
                    <span className="text-destructive">No credits</span>
                ) : (
                    <>
                        <span className={cn(
                            isLow
                                ? "text-coral-dark dark:text-[#FF6B9D]"
                                : "text-charcoal dark:text-[#F8E8EE]"
                        )}>
                            {credits}
                        </span>
                        <span className="text-gray-muted dark:text-[#94A3B8]"> credits</span>
                    </>
                )}
            </span>

            {/* Mini progress bar */}
            <div className={cn(
                "bg-gray-200 dark:bg-[#334155] rounded-full overflow-hidden",
                size === "sm" ? "w-8 h-1" : "w-12 h-1.5"
            )}>
                <div
                    className={cn(
                        "h-full rounded-full transition-all duration-500",
                        isEmpty
                            ? "bg-destructive"
                            : isLow
                                ? "bg-coral dark:bg-[#FF6B9D]"
                                : "gradient-rose dark:bg-gradient-to-r dark:from-[#FF6B9D] dark:to-[#FF85B3]"
                    )}
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {/* Upgrade hint on hover */}
            {showUpgradeHint && (
                <span className="hidden group-hover:inline text-xs text-rose dark:text-[#FF6B9D] ml-1">
                    ↑ Upgrade
                </span>
            )}
        </Badge>
    );
}
