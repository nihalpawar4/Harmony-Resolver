import type { Metadata } from "next";
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import "./globals.css";

// Google Fonts configuration
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Harmony Resolver | AI Relationship Mediator",
  description:
    "An AI-powered relationship conflict mediator that provides neutral, empathetic advice based on proven psychology techniques like Gottman Method and Non-Violent Communication.",
  keywords: [
    "relationship advice",
    "conflict resolution",
    "AI mediator",
    "couples therapy",
    "communication skills",
    "Gottman Method",
    "NVC",
  ],
  authors: [{ name: "Harmony Resolver Team" }],
  openGraph: {
    title: "Harmony Resolver | AI Relationship Mediator",
    description:
      "Get neutral, empathetic relationship advice powered by AI and proven psychology.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harmony Resolver | AI Relationship Mediator",
    description:
      "Get neutral, empathetic relationship advice powered by AI and proven psychology.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${manrope.variable} ${playfair.variable} font-body antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
