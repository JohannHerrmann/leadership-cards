import { useQuery } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";

export type LeaderboardRow = {
  user_id: string;
  display_name: string | null;
  current_streak: number;
  total_cards_viewed: number;
  score: number;
};

export function useLeaderboard(limit = 10) {
  return useQuery({
    queryKey: ["leaderboard", limit],
    queryFn: async (): Promise<LeaderboardRow[]> => {
      const { data, error } = await supabase
        .from("leaderboard_view")
        .select("*")
        .order("score", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data as LeaderboardRow[];
    },
  });
}
