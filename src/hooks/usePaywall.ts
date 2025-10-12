import { useQuery } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { useAuth } from "./useAuth";

export function usePaywall() {
  const { userId } = useAuth();

  const { data: profile } = useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_profiles")
        .select("subscription_tier,total_cards_viewed")
        .eq("id", userId!)
        .single();
      if (error) throw error;
      return data as { subscription_tier: "free" | "premium"; total_cards_viewed: number };
    },
    enabled: !!userId,
  });

  const isFree = profile?.subscription_tier === "free";
  const reachedLimit = isFree && (profile?.total_cards_viewed ?? 0) >= 30;

  return { isFree, reachedLimit };
}
