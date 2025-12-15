import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Check if Supabase is configured
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

// Create a Supabase client for server-side operations
export async function createClient() {
    if (!isSupabaseConfigured) {
        // Return a mock client that does nothing
        return {
            auth: {
                getUser: async () => ({ data: { user: null }, error: null }),
                exchangeCodeForSession: async () => ({ error: null }),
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
        } as ReturnType<typeof createServerClient>;
    }

    const cookieStore = await cookies();

    return createServerClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
        cookies: {
            getAll() {
                return cookieStore.getAll();
            },
            setAll(cookiesToSet) {
                try {
                    cookiesToSet.forEach(({ name, value, options }) => {
                        cookieStore.set(name, value, options);
                    });
                } catch {
                    // The `setAll` method was called from a Server Component.
                    // This can be ignored if you have middleware refreshing
                    // user sessions.
                }
            },
        },
    });
}
