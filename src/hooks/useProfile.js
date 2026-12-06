import { useCallback, useEffect, useState } from "react";

import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

export default function useProfile() {
  const { user, isAuthenticated, updateProfile } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    if (!user || !isAuthenticated) {
      setProfile(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let databaseProfile = null;

      if (supabase) {
        const { data, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (profileError) throw profileError;

        databaseProfile = data;
      }

      const metadata = user.user_metadata || {};

      setProfile({
        ...metadata,
        ...(databaseProfile || {}),
        id: user.id,
        email: user.email,
        full_name:
          databaseProfile?.full_name ||
          metadata.full_name ||
          "",
        avatar_url:
          databaseProfile?.avatar_url ||
          metadata.avatar_url ||
          null,
      });
    } catch (err) {
      setError(err.message || "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  }, [user, isAuthenticated]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const saveProfile = useCallback(
    async (updates) => {
      if (!user || !isAuthenticated) {
        return { error: "You must be signed in." };
      }

      const { error: updateError } = await updateProfile(updates);

      if (updateError) {
        return { error: updateError };
      }

      await fetchProfile();

      return { error: null };
    },
    [user, isAuthenticated, updateProfile, fetchProfile]
  );

  return {
    profile,
    loading,
    error,
    fetchProfile,
    saveProfile,
  };
}