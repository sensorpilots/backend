import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const isMock = !supabaseUrl || !supabaseAnonKey || supabaseUrl === 'YOUR_SUPABASE_URL';

// Mock implementation of Supabase for testing and previewing
export const mockSupabase = {
  auth: {
    getSession: async () => {
      const stored = localStorage.getItem('sb-session');
      if (stored) {
        try {
          return { data: { session: JSON.parse(stored) }, error: null };
        } catch (e) {
          return { data: { session: null }, error: null };
        }
      }
      return { data: { session: null }, error: null };
    },
    onAuthStateChange: (callback: (event: string, session: any) => void) => {
      const handleStorage = () => {
        const stored = localStorage.getItem('sb-session');
        const session = stored ? JSON.parse(stored) : null;
        callback(session ? 'SIGNED_IN' : 'SIGNED_OUT', session);
      };
      
      window.addEventListener('storage', handleStorage);
      
      // Call once initially to initialize state
      const stored = localStorage.getItem('sb-session');
      const session = stored ? JSON.parse(stored) : null;
      setTimeout(() => callback(session ? 'SIGNED_IN' : 'SIGNED_OUT', session), 0);

      return {
        data: {
          subscription: {
            unsubscribe: () => {
              window.removeEventListener('storage', handleStorage);
            }
          }
        }
      };
    },
    signInWithPassword: async ({ email, password }: any) => {
      if (email && password) {
        const user = {
          id: 'mock-user-uuid',
          email,
          user_metadata: { name: email.split('@')[0] }
        };
        const session = {
          access_token: 'mock-token-xyz',
          user,
          expires_at: Math.floor(Date.now() / 1000) + 3600
        };
        localStorage.setItem('sb-session', JSON.stringify(session));
        window.dispatchEvent(new Event('storage'));
        return { data: { user, session }, error: null };
      }
      return { data: { user: null, session: null }, error: { message: 'Invalid email or password' } };
    },
    signUp: async ({ email, password, options }: any) => {
      if (email && password) {
        const user = {
          id: 'mock-user-uuid',
          email,
          user_metadata: options?.data || { name: email.split('@')[0] }
        };
        const session = {
          access_token: 'mock-token-xyz',
          user,
          expires_at: Math.floor(Date.now() / 1000) + 3600
        };
        localStorage.setItem('sb-session', JSON.stringify(session));
        window.dispatchEvent(new Event('storage'));
        return { data: { user, session }, error: null };
      }
      return { data: { user: null, session: null }, error: { message: 'Registration failed' } };
    },
    signOut: async () => {
      localStorage.removeItem('sb-session');
      window.dispatchEvent(new Event('storage'));
      return { error: null };
    }
  },
  from: (_table: string) => {
    return {
      select: () => ({
        order: () => ({
          limit: () => Promise.resolve({ data: [], error: null }),
          then: (cb: any) => cb({ data: [], error: null })
        }),
        then: (cb: any) => cb({ data: [], error: null })
      }),
      insert: () => Promise.resolve({ data: null, error: null }),
      update: () => Promise.resolve({ data: null, error: null }),
      delete: () => Promise.resolve({ data: null, error: null })
    };
  }
};

export const supabase = isMock
  ? (mockSupabase as any)
  : createClient(supabaseUrl, supabaseAnonKey);

if (isMock) {
  console.warn(
    'Supabase keys are missing. Using mock database and authentication client. Define VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in a .env file to connect to live Supabase.'
  );
}
