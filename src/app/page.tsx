"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { DisclaimerBanner } from "@/components/disclaimer-banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Heart,
  MessageCircle,
  Shield,
  Sparkles,
  ArrowRight,
  Users,
  BookOpen,
  Lock,
  Star,
  CheckCircle,
  HeartHandshake,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-warm">
      {/* Navigation */}
      <Header />

      {/* Hero Section */}
      <section className="pt-20 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Decorative hearts background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 text-6xl opacity-5 dark:opacity-10">💕</div>
          <div className="absolute top-40 right-20 text-8xl opacity-5 dark:opacity-10">💗</div>
          <div className="absolute bottom-20 left-1/4 text-7xl opacity-5 dark:opacity-10">💖</div>
        </div>

        <div className="max-w-4xl mx-auto text-center stagger-children relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blush dark:bg-[#334155] border border-coral/30 dark:border-[#FF6B9D]/30 mb-6 sm:mb-8 shadow-soft">
            <Heart className="w-4 h-4 text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D]" />
            <span className="text-sm font-medium text-charcoal dark:text-[#F8E8EE]">
              AI Relationship Mediator
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] leading-tight mb-4 sm:mb-6">
            Navigate Love Conflicts with{" "}
            <span className="bg-gradient-to-r from-rose dark:from-[#FF6B9D] to-coral dark:to-[#FF85B3] bg-clip-text text-transparent">
              Warmth & Understanding
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl text-gray-body dark:text-[#E2E8F0] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
            An AI mediator that helps you understand both perspectives, heal
            misunderstandings, and communicate with love – based on proven
            relationship psychology.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
            <Link href="/resolve" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto gradient-rose text-white rounded-xl px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-medium shadow-warm hover:shadow-soft-lg transition-smooth border-0"
              >
                <HeartHandshake className="w-5 h-5 mr-2" />
                Start Healing – It&apos;s Free
              </Button>
            </Link>
            <Link href="#how-it-works" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-coral/50 dark:border-[#FF6B9D]/50 text-charcoal dark:text-[#F8E8EE] hover:bg-blush/50 dark:hover:bg-[#FF6B9D]/10 rounded-xl px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Learn How It Works
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-10 text-xs sm:text-sm text-gray-muted dark:text-[#94A3B8]">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-rose dark:text-[#FF6B9D]" />
              <span>100% Anonymous</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-rose dark:text-[#FF6B9D]" />
              <span>Private & Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-rose dark:text-[#FF6B9D]" />
              <span>20 Free Sessions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-y border-gray-border dark:border-[#334155] bg-blush-lighter/50 dark:bg-[#1E293B]/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-gray-muted dark:text-[#94A3B8]">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full gradient-blush ring-2 ring-white dark:ring-[#0F172A]"
                  />
                ))}
              </div>
              <span className="text-sm ml-2">1,000+ couples helped</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-rose dark:fill-[#FF6B9D] text-rose dark:text-[#FF6B9D]" />
              ))}
              <span className="text-sm ml-2">4.9/5 satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 stagger-children">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] mb-4">
              How Harmony Heals Relationships
            </h2>
            <p className="text-base sm:text-lg text-gray-body dark:text-[#E2E8F0] max-w-2xl mx-auto">
              Our AI uses proven psychological frameworks to guide you through
              love challenges with empathy and neutrality.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 stagger-children">
            {/* Feature 1 */}
            <Card className="p-6 sm:p-8 rounded-2xl shadow-soft border-coral/20 dark:border-[#FF6B9D]/20 hover:shadow-warm transition-smooth group bg-white dark:bg-[#1E293B]">
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-blush dark:bg-[#FF6B9D]/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-smooth">
                <Users className="w-6 sm:w-7 h-6 sm:h-7 text-rose dark:text-[#FF6B9D]" />
              </div>
              <h3 className="text-lg sm:text-xl font-sans font-semibold text-charcoal dark:text-[#F8E8EE] mb-2 sm:mb-3">
                Both Hearts Heard
              </h3>
              <p className="text-sm sm:text-base text-gray-body dark:text-[#E2E8F0] leading-relaxed">
                Our AI validates both sides without taking sides, helping you
                understand the emotions and needs behind each position.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="p-6 sm:p-8 rounded-2xl shadow-soft border-coral/20 dark:border-[#FF6B9D]/20 hover:shadow-warm transition-smooth group bg-white dark:bg-[#1E293B]">
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-blush dark:bg-[#FF6B9D]/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-smooth">
                <MessageCircle className="w-6 sm:w-7 h-6 sm:h-7 text-rose dark:text-[#FF6B9D]" />
              </div>
              <h3 className="text-lg sm:text-xl font-sans font-semibold text-charcoal dark:text-[#F8E8EE] mb-2 sm:mb-3">
                Love Scripts
              </h3>
              <p className="text-sm sm:text-base text-gray-body dark:text-[#E2E8F0] leading-relaxed">
                Get ready-to-use phrases based on Non-Violent Communication
                to express feelings without blame or criticism.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="p-6 sm:p-8 rounded-2xl shadow-soft border-coral/20 dark:border-[#FF6B9D]/20 hover:shadow-warm transition-smooth group bg-white dark:bg-[#1E293B] sm:col-span-2 lg:col-span-1">
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-blush dark:bg-[#FF6B9D]/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-smooth">
                <Heart className="w-6 sm:w-7 h-6 sm:h-7 text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D]" />
              </div>
              <h3 className="text-lg sm:text-xl font-sans font-semibold text-charcoal dark:text-[#F8E8EE] mb-2 sm:mb-3">
                Gottman-Inspired
              </h3>
              <p className="text-sm sm:text-base text-gray-body dark:text-[#E2E8F0] leading-relaxed">
                Based on 40+ years of relationship research from the Gottman
                Institute, focused on repair and reconnection.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-blush-lighter/30 dark:bg-[#1E293B]/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] mb-4">
              Simple. Private. Loving.
            </h2>
            <p className="text-base sm:text-lg text-gray-body dark:text-[#E2E8F0]">
              Three easy steps to gaining clarity on your relationship.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {/* Step 1 */}
            <div className="flex items-start gap-4 sm:gap-6 group">
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full gradient-rose flex items-center justify-center flex-shrink-0 font-sans font-bold text-white text-base sm:text-lg group-hover:scale-110 transition-smooth shadow-warm">
                1
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-sans font-semibold text-charcoal dark:text-[#F8E8EE] mb-2">
                  Share Your Heart
                </h3>
                <p className="text-sm sm:text-base text-gray-body dark:text-[#E2E8F0] leading-relaxed">
                  Describe what happened from your perspective. Include both
                  sides if possible – the more context, the better guidance.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4 sm:gap-6 group">
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full gradient-blush flex items-center justify-center flex-shrink-0 font-sans font-bold text-charcoal dark:text-white text-base sm:text-lg group-hover:scale-110 transition-smooth shadow-soft">
                2
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-sans font-semibold text-charcoal dark:text-[#F8E8EE] mb-2">
                  Receive Empathy
                </h3>
                <p className="text-sm sm:text-base text-gray-body dark:text-[#E2E8F0] leading-relaxed">
                  Harmony analyzes both perspectives, identifies underlying
                  needs, and provides balanced insights with love scripts.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4 sm:gap-6 group">
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full gradient-rose flex items-center justify-center flex-shrink-0 font-sans font-bold text-white text-base sm:text-lg group-hover:scale-110 transition-smooth shadow-warm">
                3
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-sans font-semibold text-charcoal dark:text-[#F8E8EE] mb-2">
                  Heal & Connect
                </h3>
                <p className="text-sm sm:text-base text-gray-body dark:text-[#E2E8F0] leading-relaxed">
                  Use the suggested scripts and strategies in your real
                  conversations. Return anytime for more support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="p-6 sm:p-10 rounded-2xl gradient-blush border-coral/20 dark:border-[#FF6B9D]/20 shadow-warm">
            <div className="text-center">
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-rose dark:fill-[#0F172A] text-rose dark:text-[#0F172A]" />
                ))}
              </div>
              <blockquote className="font-display italic text-lg sm:text-xl md:text-2xl text-charcoal dark:text-[#0F172A] leading-relaxed mb-6">
                &ldquo;Harmony helped me see my partner&apos;s perspective in a way I
                couldn&apos;t before. The love scripts were exactly what I
                needed to start a healing conversation.&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-rose" />
                <div className="text-left">
                  <p className="font-medium text-charcoal dark:text-[#0F172A]">Anonymous</p>
                  <p className="text-sm text-gray-muted dark:text-[#1E293B]">Together 5 years</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-blush-lighter/30 dark:bg-[#1E293B]/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-charcoal dark:text-[#F8E8EE] text-center mb-8 sm:mb-12">
            What You&apos;ll Receive From Each Session
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              "Emotional validation for both partners",
              "Understanding of underlying love needs",
              "Ready-to-use communication scripts",
              "Gottman-inspired repair strategies",
              "Pattern recognition in conflict styles",
              "Crisis resources when needed",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-coral/20 dark:border-[#FF6B9D]/20 shadow-soft"
              >
                <CheckCircle className="w-5 h-5 text-rose dark:text-[#FF6B9D] flex-shrink-0 mt-0.5" />
                <span className="text-charcoal dark:text-[#E2E8F0]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <Card className="p-8 sm:p-10 md:p-14 rounded-3xl gradient-blush border-coral/30 dark:border-[#FF6B9D]/30 shadow-warm">
            <div className="text-5xl mb-4">💕</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-charcoal dark:text-[#0F172A] mb-4">
              Ready to Find Harmony?
            </h2>
            <p className="text-base sm:text-lg text-gray-body dark:text-[#1E293B] mb-6 sm:mb-8 max-w-xl mx-auto">
              Start your free session now. No sign-up required – just describe
              your situation and receive instant, loving guidance.
            </p>
            <Link href="/resolve">
              <Button
                size="lg"
                className="gradient-rose text-white rounded-xl px-8 sm:px-10 py-5 sm:py-6 text-base sm:text-lg font-medium shadow-warm hover:shadow-soft-lg transition-smooth border-0"
              >
                <Heart className="w-5 h-5 mr-2 fill-white" />
                Start Your Free Session
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-t border-gray-border dark:border-[#334155]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose dark:text-[#FF6B9D] fill-rose dark:fill-[#FF6B9D]" />
            <span className="text-sm text-gray-muted dark:text-[#94A3B8]">
              Harmony Resolver © 2025 – Made with love by Nihal Pawar
            </span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 text-sm text-gray-muted dark:text-[#94A3B8]">
            <Link
              href="#"
              className="hover:text-rose dark:hover:text-[#FF6B9D] transition-smooth"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="hover:text-rose dark:hover:text-[#FF6B9D] transition-smooth"
            >
              Terms
            </Link>
            <a
              href="https://988lifeline.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rose dark:hover:text-[#FF6B9D] transition-smooth"
            >
              Crisis Resources
            </a>
          </div>
        </div>
      </footer>

      {/* Disclaimer Banner */}
      <DisclaimerBanner />
    </div>
  );
}
