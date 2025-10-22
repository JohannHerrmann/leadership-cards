import { useQuery } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";

export function usePopular() {
  return useQuery({
    queryKey: ["popular-daily"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("stats_cache")
        .select("stat_data, generated_at")
        .eq("stat_type", "popular")
        .eq("period", "daily")
        .order("generated_at", { ascending: false })
        .limit(1)
        .single();
      if (error) throw error;
      return data?.stat_data ?? { top_cards: [], top_categories: [] };
    },
  });
}
