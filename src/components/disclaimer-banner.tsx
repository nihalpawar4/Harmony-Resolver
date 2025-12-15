"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, X, ExternalLink, AlertTriangle } from "lucide-react";

const STORAGE_KEY = "harmony-disclaimer-accepted";

// Check if disclaimer was accepted on initial render (client-side only)
function getInitialShowModal(): boolean {
    if (typeof window === "undefined") return false;
    return !localStorage.getItem(STORAGE_KEY);
}

export function DisclaimerBanner() {
    const [isVisible, setIsVisible] = useState(true);
    const [showModal, setShowModal] = useState(getInitialShowModal);

    const handleAccept = useCallback(() => {
        localStorage.setItem(STORAGE_KEY, "true");
        setShowModal(false);
    }, []);

    const handleClose = useCallback(() => {
        setIsVisible(false);
    }, []);

    if (!isVisible) return null;

    return (
        <>
            {/* First-Visit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
                    <Card className="w-full max-w-lg p-6 sm:p-8 rounded-2xl shadow-soft-lg dark:shadow-glow-pink border-coral/30 dark:border-[#FF6B9D]/30 bg-white dark:bg-[#1E293B] animate-fade-in-up">
                        <div className="text-center">
                            {/* Icon */}
                            <div className="w-16 h-16 rounded-2xl gradient-blush flex items-center justify-center mx-auto mb-4 shadow-warm dark:shadow-glow-pink">
                                <Heart className="w-8 h-8 text-rose dark:text-[#0F172A] fill-rose dark:fill-[#0F172A]" />
                            </div>

                            {/* Title */}
                            <h2 className="text-xl sm:text-2xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] mb-2">
                                Welcome to Harmony 💕
                            </h2>

                            {/* Description */}
                            <p className="text-gray-body dark:text-[#E2E8F0] mb-6 leading-relaxed">
                                I&apos;m an AI helper for relationship guidance. While I can offer
                                support and communication tips, please remember:
                            </p>

                            {/* Key Points */}
                            <div className="bg-blush/50 dark:bg-[#FF6B9D]/10 rounded-xl p-4 text-left mb-6 border border-coral/20 dark:border-[#FF6B9D]/20">
                                <ul className="space-y-3 text-sm text-gray-body dark:text-[#E2E8F0]">
                                    <li className="flex items-start gap-2">
                                        <AlertTriangle className="w-4 h-4 text-rose dark:text-[#FF6B9D] flex-shrink-0 mt-0.5" />
                                        <span>
                                            <strong className="text-charcoal dark:text-[#F8E8EE]">Not a therapist:</strong> I&apos;m AI-powered, not a
                                            licensed professional.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <AlertTriangle className="w-4 h-4 text-rose dark:text-[#FF6B9D] flex-shrink-0 mt-0.5" />
                                        <span>
                                            <strong className="text-charcoal dark:text-[#F8E8EE]">For guidance only:</strong> This is not a substitute
                                            for professional help.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <AlertTriangle className="w-4 h-4 text-rose dark:text-[#FF6B9D] flex-shrink-0 mt-0.5" />
                                        <span>
                                            <strong className="text-charcoal dark:text-[#F8E8EE]">Crisis support:</strong> If you&apos;re in danger or
                                            crisis, please contact professionals immediately.
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            {/* Crisis Resources */}
                            <div className="text-left mb-6 p-4 rounded-xl bg-mint/50 dark:bg-[#10B981]/10 border border-mint-dark/20 dark:border-[#10B981]/20">
                                <p className="text-sm font-medium text-charcoal dark:text-[#F8E8EE] mb-2">
                                    If you need immediate help:
                                </p>
                                <ul className="text-sm text-gray-body dark:text-[#E2E8F0] space-y-1">
                                    <li>🆘 National Domestic Violence: 1-800-799-7233</li>
                                    <li>📞 988 Suicide & Crisis Lifeline: Call or text 988</li>
                                    <li>💬 Crisis Text Line: Text HOME to 741741</li>
                                </ul>
                            </div>

                            {/* Accept Button */}
                            <Button
                                onClick={handleAccept}
                                className="w-full gradient-rose text-white rounded-xl py-6 text-base font-medium shadow-warm dark:shadow-glow-pink hover:shadow-soft-lg transition-smooth border-0"
                            >
                                <Heart className="w-5 h-5 mr-2 fill-white" />
                                I Understand, Let&apos;s Begin
                            </Button>
                        </div>
                    </Card>
                </div>
            )}

            {/* Persistent Bottom Banner */}
            <div className="fixed bottom-0 left-0 right-0 z-30 p-2 sm:p-3 bg-blush/90 dark:bg-[#1E293B]/95 backdrop-blur-lg border-t border-coral/20 dark:border-[#FF6B9D]/20">
                <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm text-gray-body dark:text-[#E2E8F0] flex items-center gap-2">
                        <Heart className="w-4 h-4 text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D] flex-shrink-0" />
                        <span>
                            <span className="hidden sm:inline">
                                AI guidance only – not professional therapy.{" "}
                            </span>
                            <span className="sm:hidden">AI guidance only. </span>
                            <a
                                href="https://988lifeline.org/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-rose dark:text-[#FF6B9D] hover:underline inline-flex items-center gap-1"
                            >
                                Crisis resources
                                <ExternalLink className="w-3 h-3" />
                            </a>
                        </span>
                    </p>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleClose}
                        className="h-8 w-8 rounded-full hover:bg-rose/20 dark:hover:bg-[#FF6B9D]/20"
                    >
                        <X className="w-4 h-4 text-gray-muted dark:text-[#94A3B8]" />
                    </Button>
                </div>
            </div>
        </>
    );
}
