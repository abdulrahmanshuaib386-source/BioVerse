import { supabase } from "./supabase";

export async function getCurrentUser() {
  if (!supabase) {
    return { user: null, error: "Supabase is not configured." };
  }

  try {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    return {
      user: data.user,
      error: null,
    };
  } catch (error) {
    return {
      user: null,
      error: error.message,
    };
  }
}

export async function getCurrentSession() {
  if (!supabase) {
    return { session: null, error: "Supabase is not configured." };
  }

  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    return {
      session: data.session,
      error: null,
    };
  } catch (error) {
    return {
      session: null,
      error: error.message,
    };
  }
}

export function listenToAuthChanges(callback) {
  if (!supabase) {
    return () => {};
  }

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    callback?.(event, session);
  });

  return () => subscription.unsubscribe();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    String(email || "").trim()
  );
}

export function isValidPassword(password) {
  return typeof password === "string" && password.length >= 8;
}