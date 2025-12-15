"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();

    // Use resolvedTheme for initial render to avoid hydration mismatch
    const currentTheme = resolvedTheme || theme;

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
            className="w-10 h-10 rounded-full hover:bg-blush dark:hover:bg-[#FF6B9D]/10 transition-smooth"
            suppressHydrationWarning
        >
            {currentTheme === "dark" ? (
                <Sun className="w-5 h-5 text-[#FF6B9D]" />
            ) : (
                <Moon className="w-5 h-5 text-rose" />
            )}
        </Button>
    );
}
