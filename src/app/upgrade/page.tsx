"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Heart,
    Check,
    Sparkles,
    Infinity,
    MessageCircle,
    History,
    Shield,
    Zap,
    ChevronDown,
} from "lucide-react";
import { useState } from "react";

const plans = [
    {
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Get started with relationship guidance",
        features: [
            "20 sessions per day",
            "Basic conflict resolution",
            "Local session history",
            "Standard response time",
        ],
        cta: "Current Plan",
        popular: false,
        disabled: true,
        icon: Heart,
    },
    {
        name: "Premium",
        price: "$9.99",
        period: "/month",
        description: "For those committed to growth",
        features: [
            "Unlimited sessions",
            "Cloud session sync",
            "Priority response time",
            "Advanced insights",
            "Email support",
        ],
        cta: "Coming Soon",
        popular: true,
        disabled: true,
        icon: Sparkles,
    },
    {
        name: "Unlimited",
        price: "$19.99",
        period: "/month",
        description: "Full relationship toolkit",
        features: [
            "Everything in Premium",
            "Couples shared history",
            "Progress tracking",
            "Video call integration",
            "Priority support",
        ],
        cta: "Coming Soon",
        popular: false,
        disabled: true,
        icon: Infinity,
    },
];

const faqs = [
    {
        question: "When will Premium be available?",
        answer:
            "We're working hard on Premium features! Sign up with your email to be notified when it launches.",
    },
    {
        question: "Is my data secure?",
        answer:
            "Absolutely. Your conversations are encrypted and we never share your data. Sessions are private to you.",
    },
    {
        question: "Can I use Harmony for serious relationship issues?",
        answer:
            "Harmony provides guidance based on psychology research, but it's not a substitute for professional therapy. For serious issues, please consult a licensed therapist.",
    },
    {
        question: "How do the free sessions work?",
        answer:
            "You get 20 free AI interactions per day. Each response from Harmony counts as one session. Credits reset daily at midnight.",
    },
];

export default function UpgradePage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="min-h-screen gradient-warm">
            <Header />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                {/* Header */}
                <div className="text-center mb-12 stagger-children">
                    <Badge className="mb-4 bg-blush dark:bg-[#FF6B9D]/20 text-charcoal dark:text-[#FF6B9D] border-coral/30 dark:border-[#FF6B9D]/30">
                        <Zap className="w-3 h-3 mr-1" />
                        Upgrade Your Love Life 💕
                    </Badge>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] mb-4">
                        Choose Your Path to{" "}
                        <span className="bg-gradient-to-r from-rose dark:from-[#FF6B9D] to-coral dark:to-[#FF85B3] bg-clip-text text-transparent">
                            Harmony
                        </span>
                    </h1>
                    <p className="text-gray-body dark:text-[#E2E8F0] max-w-2xl mx-auto text-lg">
                        Invest in your relationships with AI-powered guidance based on
                        proven psychology frameworks.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    {plans.map((plan) => (
                        <Card
                            key={plan.name}
                            className={`relative rounded-2xl transition-smooth bg-white dark:bg-[#1E293B] ${plan.popular
                                    ? "border-rose dark:border-[#FF6B9D] shadow-warm dark:shadow-glow-pink scale-[1.02]"
                                    : "border-coral/20 dark:border-[#FF6B9D]/20 hover:border-rose/50 dark:hover:border-[#FF6B9D]/50"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <Badge className="gradient-rose text-white border-0 shadow-warm dark:shadow-glow-pink">
                                        Most Popular
                                    </Badge>
                                </div>
                            )}

                            <CardHeader className="text-center pt-8 pb-4">
                                <div
                                    className={`w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center shadow-soft dark:shadow-glow-pink ${plan.popular ? "gradient-rose" : "gradient-blush"
                                        }`}
                                >
                                    <plan.icon className={`w-7 h-7 ${plan.popular ? "text-white" : "text-rose dark:text-[#0F172A]"}`} />
                                </div>
                                <CardTitle className="text-xl font-sans font-bold text-charcoal dark:text-[#F8E8EE]">
                                    {plan.name}
                                </CardTitle>
                                <p className="text-gray-muted dark:text-[#94A3B8] text-sm mt-1">
                                    {plan.description}
                                </p>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold text-charcoal dark:text-[#F8E8EE]">
                                        {plan.price}
                                    </span>
                                    <span className="text-gray-muted dark:text-[#94A3B8]">{plan.period}</span>
                                </div>
                            </CardHeader>

                            <CardContent className="pt-4">
                                <ul className="space-y-3 mb-6">
                                    {plan.features.map((feature, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center gap-2 text-sm text-gray-body dark:text-[#E2E8F0]"
                                        >
                                            <Check className="w-4 h-4 text-rose dark:text-[#FF6B9D] flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    disabled={plan.disabled}
                                    className={`w-full rounded-xl py-5 transition-smooth border-0 ${plan.popular
                                            ? "gradient-rose text-white shadow-warm dark:shadow-glow-pink"
                                            : plan.name === "Free"
                                                ? "bg-blush dark:bg-[#334155] text-charcoal dark:text-[#F8E8EE] hover:bg-blush-light dark:hover:bg-[#475569]"
                                                : "bg-gray-light dark:bg-[#334155] text-gray-body dark:text-[#E2E8F0] hover:bg-gray-200 dark:hover:bg-[#475569]"
                                        }`}
                                >
                                    {plan.cta}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Features */}
                <div className="grid sm:grid-cols-3 gap-6 mb-16">
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-blush/50 dark:bg-[#FF6B9D]/10 border border-coral/20 dark:border-[#FF6B9D]/20">
                        <MessageCircle className="w-8 h-8 text-rose dark:text-[#FF6B9D] flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-charcoal dark:text-[#F8E8EE]">Unlimited Chats</h3>
                            <p className="text-sm text-gray-muted dark:text-[#94A3B8]">
                                No limits on healing conversations
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-blush/50 dark:bg-[#FF6B9D]/10 border border-coral/20 dark:border-[#FF6B9D]/20">
                        <History className="w-8 h-8 text-rose dark:text-[#FF6B9D] flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-charcoal dark:text-[#F8E8EE]">Cloud Sync</h3>
                            <p className="text-sm text-gray-muted dark:text-[#94A3B8]">
                                Access history anywhere
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-blush/50 dark:bg-[#FF6B9D]/10 border border-coral/20 dark:border-[#FF6B9D]/20">
                        <Shield className="w-8 h-8 text-rose dark:text-[#FF6B9D] flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-charcoal dark:text-[#F8E8EE]">Private & Secure</h3>
                            <p className="text-sm text-gray-muted dark:text-[#94A3B8]">
                                Your data stays protected
                            </p>
                        </div>
                    </div>
                </div>

                {/* FAQ */}
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-2xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] text-center mb-8">
                        Frequently Asked Questions 💭
                    </h2>
                    <div className="space-y-3">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className="rounded-xl border border-coral/20 dark:border-[#FF6B9D]/20 overflow-hidden bg-white dark:bg-[#1E293B]"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-blush/30 dark:hover:bg-[#FF6B9D]/10 transition-smooth"
                                >
                                    <span className="font-medium text-charcoal dark:text-[#F8E8EE]">{faq.question}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-gray-muted dark:text-[#94A3B8] transition-transform ${openFaq === i ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>
                                {openFaq === i && (
                                    <div className="px-6 pb-4 pt-0">
                                        <p className="text-gray-body dark:text-[#E2E8F0] text-sm">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Back to Chat CTA */}
                <div className="text-center mt-12">
                    <Link href="/resolve">
                        <Button
                            variant="outline"
                            className="border-coral/30 dark:border-[#FF6B9D]/30 text-charcoal dark:text-[#F8E8EE] hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 rounded-xl px-8"
                        >
                            <Heart className="w-4 h-4 mr-2 text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D]" />
                            Back to Chat
                        </Button>
                    </Link>
                </div>
            </main>
        </div>
    );
}
