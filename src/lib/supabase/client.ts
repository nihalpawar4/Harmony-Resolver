import { createBrowserClient } from "@supabase/ssr";

// Check if Supabase is configured
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

// Create a Supabase client for browser-side operations
// Returns a mock client if Supabase is not configured
export function createClient() {
    if (!isSupabaseConfigured) {
        // Return a mock client that does nothing
        return {
            auth: {
                getUser: async () => ({ data: { user: null }, error: null }),
                signUp: async () => ({ data: { user: null }, error: { message: "Supabase not configured" } }),
                signInWithPassword: async () => ({ data: { user: null }, error: { message: "Supabase not configured" } }),
                signOut: async () => ({ error: null }),
                onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } }),
            },
            from: () => ({
                select: () => ({
                    eq: () => ({
                        order: async () => ({ data: [], error: null }),
                    }),
                }),
                insert: async () => ({ data: null, error: null }),
                delete: () => ({
                    eq: async () => ({ data: null, error: null }),
                }),
            }),
        } as ReturnType<typeof createBrowserClient>;
    }

    return createBrowserClient(SUPABASE_URL!, SUPABASE_ANON_KEY!);
}
