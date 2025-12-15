import { User } from "@supabase/supabase-js";

// Session type for chat history
export interface ChatSession {
    id: string;
    user_id: string | null;
    dispute_text: string;
    ai_response: string;
    created_at: string;
}

// User profile with credits
export interface UserProfile {
    id: string;
    email: string;
    credits: number;
    created_at: string;
}

// Auth state
export interface AuthState {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
}

// Chat message type
export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

// Credit tiers
export const CREDIT_TIERS = {
    FREE: {
        name: "Free",
        credits: 20,
        color: "sage",
    },
    PREMIUM: {
        name: "Premium",
        credits: 100,
        color: "lavender",
    },
    UNLIMITED: {
        name: "Unlimited",
        credits: Infinity,
        color: "blush",
    },
} as const;
