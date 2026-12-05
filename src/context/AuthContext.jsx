import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  isSupabaseConfigured,
  supabase,
} from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;

    async function initializeAuth() {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Authentication error:", error.message);
      }

      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    }

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;

        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signUp({
    fullName,
    email,
    password,
    educationLevel,
    interests,
  }) {
    if (!supabase) {
      return {
        error: new Error("Supabase is not configured yet."),
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          education_level: educationLevel,
          interests: interests || [],
        },
      },
    });

    return { data, error };
  }

  async function signIn(email, password) {
    if (!supabase) {
      return {
        error: new Error("Supabase is not configured yet."),
      };
    }

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    return { data, error };
  }

  async function signOut() {
    if (!supabase) {
      return {
        error: new Error("Supabase is not configured yet."),
      };
    }

    const { error } = await supabase.auth.signOut();

    return { error };
  }

  const value = {
    user,
    session,
    loading,
    isAuthenticated: Boolean(user),
    isSupabaseConfigured,
    signUp,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
}