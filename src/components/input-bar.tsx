"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send, Loader2, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface InputBarProps {
    onSend: (message: string) => void;
    isLoading?: boolean;
    disabled?: boolean;
    placeholder?: string;
}

export function InputBar({
    onSend,
    isLoading = false,
    disabled = false,
    placeholder = "Share what's on your heart...",
}: InputBarProps) {
    const [value, setValue] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
        }
    }, [value]);

    const handleSubmit = () => {
        if (!value.trim() || isLoading || disabled) return;
        onSend(value.trim());
        setValue("");
        // Reset textarea height
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    return (
        <div className="relative">
            {/* Clean, minimal input container */}
            <div
                className={cn(
                    "flex items-end gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl transition-all",
                    "bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-sm",
                    "border border-gray-200/60 dark:border-[#334155]/60",
                    "shadow-sm hover:shadow-md",
                    "focus-within:border-rose/50 dark:focus-within:border-[#FF6B9D]/50",
                    "focus-within:shadow-warm dark:focus-within:shadow-glow-pink",
                    disabled && "opacity-50"
                )}
            >
                {/* Textarea - clean, no extra borders */}
                <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    disabled={isLoading || disabled}
                    rows={1}
                    className={cn(
                        "flex-1 resize-none bg-transparent border-0",
                        "text-charcoal dark:text-[#F8E8EE]",
                        "placeholder:text-gray-400 dark:placeholder:text-[#64748B]",
                        "focus:outline-none focus:ring-0",
                        "text-sm sm:text-base leading-relaxed",
                        "min-h-[28px] max-h-[150px] py-1"
                    )}
                />

                {/* Send Button - clean and minimal */}
                <Button
                    onClick={handleSubmit}
                    disabled={!value.trim() || isLoading || disabled}
                    size="icon"
                    className={cn(
                        "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 transition-all",
                        "gradient-rose text-white border-0",
                        "disabled:opacity-40 disabled:cursor-not-allowed",
                        "hover:scale-105 hover:shadow-warm dark:hover:shadow-glow-pink"
                    )}
                >
                    {isLoading ? (
                        <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                    ) : (
                        <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                </Button>
            </div>

            {/* Minimal helper text */}
            <div className="flex items-center justify-between mt-1.5 px-1">
                <p className="text-[10px] sm:text-xs text-gray-400 dark:text-[#64748B] flex items-center gap-1">
                    <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-rose/60 dark:text-[#FF6B9D]/60 fill-rose/60 dark:fill-[#FF6B9D]/60" />
                    <span className="hidden sm:inline">Press Enter to send</span>
                    <span className="sm:hidden">Enter to send</span>
                </p>
                {disabled && (
                    <span className="text-[10px] sm:text-xs text-rose dark:text-[#FF6B9D]">Upgrade for more</span>
                )}
            </div>
        </div>
    );
}
