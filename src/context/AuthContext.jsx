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

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, currentSession) => {
        if (!mounted) return;

        setSession(currentSession);
        setUser(currentSession?.user ?? null);
        setLoading(false);
      }
    );

    async function initializeAuth() {
      try {
        const {
          data: { session: currentSession },
          error,
        } = await supabase.auth.getSession();

        if (error) throw error;

        if (!mounted) return;

        setSession(currentSession);
        setUser(currentSession?.user ?? null);
      } catch (error) {
        console.error(
          "BIOVERSE authentication error:",
          error.message
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    initializeAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // REGISTER
  async function signUp({
    fullName,
    email,
    password,
    educationLevel,
    interests = [],
  }) {
    if (!supabase) {
      return {
        data: null,
        error: new Error(
          "Supabase is not configured."
        ),
      };
    }

    try {
      const { data, error } =
        await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              education_level: educationLevel,
              interests,
            },
          },
        });

      return { data, error };
    } catch (error) {
      return { data: null, error };
    }
  }

  // LOGIN
  async function signIn(email, password) {
    if (!supabase) {
      return {
        data: null,
        error: new Error(
          "Supabase is not configured."
        ),
      };
    }

    try {
      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      return { data, error };
    } catch (error) {
      return { data: null, error };
    }
  }

  // LOGOUT
  async function signOut() {
    if (!supabase) {
      return {
        error: new Error(
          "Supabase is not configured."
        ),
      };
    }

    try {
      const { error } =
        await supabase.auth.signOut();

      return { error };
    } catch (error) {
      return { error };
    }
  }

  // PASSWORD RECOVERY
  async function resetPassword(email) {
    if (!supabase) {
      return {
        error: new Error(
          "Supabase is not configured."
        ),
      };
    }

    try {
      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email.trim().toLowerCase(),
          {
            redirectTo: window.location.origin,
          }
        );

      return { error };
    } catch (error) {
      return { error };
    }
  }

  // UPDATE PASSWORD
  async function updatePassword(newPassword) {
    if (!supabase) {
      return {
        error: new Error(
          "Supabase is not configured."
        ),
      };
    }

    try {
      const { error } =
        await supabase.auth.updateUser({
          password: newPassword,
        });

      return { error };
    } catch (error) {
      return { error };
    }
  }

  // UPDATE USER METADATA
  async function updateProfile(updates) {
    if (!supabase || !user) {
      return {
        data: null,
        error: new Error(
          "You must be signed in to update your profile."
        ),
      };
    }

    try {
      const { data, error } =
        await supabase.auth.updateUser({
          data: updates,
        });

      return { data, error };
    } catch (error) {
      return { data: null, error };
    }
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

    resetPassword,
    updatePassword,
    updateProfile,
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
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}