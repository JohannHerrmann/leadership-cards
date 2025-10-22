// FILE: src/hooks/useAuth.ts
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

export function useAuth() {
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    // initial load
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setUserId(data.session?.user?.id ?? null);
      setEmail(data.session?.user?.email ?? null);
      setLoading(false);
    });

    // subscribe to auth changes
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id ?? null);
      setEmail(session?.user?.email ?? null);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signOut = useMemo(
    () => async () => {
      await supabase.auth.signOut();
      // state will update via onAuthStateChange
    },
    []
  );

  return {
    userId,
    email,
    loading,
    isAuthenticated: !!userId && !loading,
    signOut,
  };
}
