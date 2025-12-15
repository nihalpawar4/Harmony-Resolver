"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

interface ChatBubbleProps {
    message: Message;
    isLatest?: boolean;
}

export function ChatBubble({ message, isLatest }: ChatBubbleProps) {
    const isUser = message.role === "user";

    return (
        <div
            className={cn(
                "flex gap-3 max-w-[90%] sm:max-w-[85%] md:max-w-[75%]",
                isUser ? "ml-auto flex-row-reverse" : "mr-auto",
                isLatest ? "animate-fade-in-up" : ""
            )}
        >
            {/* Avatar */}
            <Avatar
                className={cn(
                    "w-9 h-9 flex-shrink-0 shadow-soft ring-2 ring-offset-2 ring-offset-background",
                    isUser
                        ? "ring-rose dark:ring-[#FF6B9D]"
                        : "ring-blush dark:ring-[#FF8FAB]"
                )}
            >
                <AvatarFallback
                    className={cn(
                        isUser
                            ? "gradient-rose text-white"
                            : "gradient-blush"
                    )}
                >
                    {isUser ? (
                        <User className="w-4 h-4" />
                    ) : (
                        <Heart className="w-4 h-4 text-rose fill-rose" />
                    )}
                </AvatarFallback>
            </Avatar>

            {/* Message Bubble */}
            <div
                className={cn(
                    "px-4 sm:px-5 py-3 sm:py-4 max-w-full overflow-hidden",
                    isUser ? "chat-bubble-user" : "chat-bubble-ai"
                )}
            >
                {isUser ? (
                    <p className="leading-relaxed whitespace-pre-wrap break-words text-sm sm:text-base text-white">
                        {message.content}
                    </p>
                ) : (
                    <div className="ai-response prose prose-sm max-w-none">
                        <ReactMarkdown
                            components={{
                                h1: ({ children }) => (
                                    <h1 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-900 mt-4 mb-2 first:mt-0 flex items-center gap-2">
                                        {children}
                                    </h1>
                                ),
                                h2: ({ children }) => (
                                    <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-900 mt-4 mb-2 first:mt-0 flex items-center gap-2">
                                        {children}
                                    </h2>
                                ),
                                h3: ({ children }) => (
                                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-900 mt-3 mb-1 first:mt-0">
                                        {children}
                                    </h3>
                                ),
                                p: ({ children }) => (
                                    <p className="mb-3 leading-relaxed last:mb-0 text-sm sm:text-base text-gray-800 dark:text-gray-800">{children}</p>
                                ),
                                ul: ({ children }) => (
                                    <ul className="list-disc pl-4 sm:pl-5 mb-3 space-y-1.5">{children}</ul>
                                ),
                                ol: ({ children }) => (
                                    <ol className="list-decimal pl-4 sm:pl-5 mb-3 space-y-1.5">
                                        {children}
                                    </ol>
                                ),
                                li: ({ children }) => (
                                    <li className="leading-relaxed text-sm sm:text-base text-gray-800 dark:text-gray-800">{children}</li>
                                ),
                                blockquote: ({ children }) => (
                                    <blockquote className="font-display italic text-base sm:text-lg pl-3 sm:pl-4 border-l-4 border-rose-600 dark:border-rose-700 my-4 bg-white/30 dark:bg-white/20 py-2 pr-3 rounded-r-lg text-gray-700 dark:text-gray-700">
                                        {children}
                                    </blockquote>
                                ),
                                strong: ({ children }) => (
                                    <strong className="font-semibold text-gray-900 dark:text-gray-900">
                                        {children}
                                    </strong>
                                ),
                                em: ({ children }) => (
                                    <em className="font-display italic">{children}</em>
                                ),
                                code: ({ children }) => (
                                    <code className="bg-white/40 dark:bg-white/30 px-1.5 py-0.5 rounded text-sm font-mono text-gray-800 dark:text-gray-800">
                                        {children}
                                    </code>
                                ),
                            }}
                        >
                            {message.content}
                        </ReactMarkdown>
                    </div>
                )}

                {/* Timestamp */}
                <div
                    className={cn(
                        "text-[10px] sm:text-xs mt-2 opacity-70",
                        isUser ? "text-right text-white/80" : "text-left text-gray-600 dark:text-gray-600"
                    )}
                >
                    {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            </div>
        </div>
    );
}
