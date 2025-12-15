"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
    ReactNode,
} from "react";
import { User, AuthError, AuthChangeEvent, Session } from "@supabase/supabase-js";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    isSupabaseReady: boolean;
    signUp: (email: string, password: string) => Promise<{ error: AuthError | null }>;
    signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
    signOut: () => Promise<void>;
    credits: number;
    setCredits: (credits: number) => void;
    deductCredit: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const CREDITS_KEY = "harmony-resolver-credits";
const DEFAULT_CREDITS = 20;

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [credits, setCreditsState] = useState(DEFAULT_CREDITS);

    // Load credits from localStorage
    const loadCredits = useCallback(() => {
        if (typeof window === "undefined") return;
        const savedCredits = localStorage.getItem(CREDITS_KEY);
        if (savedCredits) {
            setCreditsState(parseInt(savedCredits, 10));
        }
    }, []);

    // Save credits to localStorage
    const saveCredits = useCallback((newCredits: number) => {
        if (typeof window === "undefined") return;
        localStorage.setItem(CREDITS_KEY, newCredits.toString());
        setCreditsState(newCredits);
    }, []);

    // Deduct one credit
    const deductCredit = useCallback(() => {
        if (credits <= 0) return false;
        const newCredits = credits - 1;
        saveCredits(newCredits);
        return true;
    }, [credits, saveCredits]);

    // Initialize auth state
    useEffect(() => {
        const initAuth = async () => {
            // Skip Supabase auth if not configured
            if (!isSupabaseConfigured) {
                setIsLoading(false);
                loadCredits();
                return;
            }

            const supabase = createClient();

            try {
                const {
                    data: { user },
                } = await supabase.auth.getUser();
                setUser(user);
            } catch (error) {
                console.error("Auth initialization error:", error);
            } finally {
                setIsLoading(false);
            }

            loadCredits();

            // Listen for auth changes
            const {
                data: { subscription },
            } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
                setUser(session?.user ?? null);
            });

            return () => {
                subscription.unsubscribe();
            };
        };

        initAuth();
    }, [loadCredits]);

    // Sign up with email
    const signUp = async (email: string, password: string) => {
        if (!isSupabaseConfigured) {
            return { error: { message: "Authentication not configured. Please set up Supabase." } as AuthError };
        }

        const supabase = createClient();
        setIsLoading(true);
        try {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            return { error };
        } finally {
            setIsLoading(false);
        }
    };

    // Sign in with email
    const signIn = async (email: string, password: string) => {
        if (!isSupabaseConfigured) {
            return { error: { message: "Authentication not configured. Please set up Supabase." } as AuthError };
        }

        const supabase = createClient();
        setIsLoading(true);
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            return { error };
        } finally {
            setIsLoading(false);
        }
    };

    // Sign out
    const signOut = async () => {
        if (!isSupabaseConfigured) {
            return;
        }

        const supabase = createClient();
        setIsLoading(true);
        try {
            await supabase.auth.signOut();
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                isAuthenticated: !!user,
                isSupabaseReady: isSupabaseConfigured,
                signUp,
                signIn,
                signOut,
                credits,
                setCredits: saveCredits,
                deductCredit,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
