import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { useUser } from "./useUser";

type StreakData = {
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
  total_cards_viewed: number;
};

export function useStreak() {
  const { user } = useUser();
  const qc = useQueryClient();

  const streakQuery = useQuery({
    queryKey: ["streak", user?.id],
    queryFn: async (): Promise<StreakData> => {
      const { data, error } = await supabase
        .from("user_profiles")
        .select("current_streak,longest_streak,last_activity_date,total_cards_viewed")
        .eq("id", user!.id)
        .single();
      if (error) throw error;
      return data as StreakData;
    },
    enabled: !!user?.id,
  });

  // Call this whenever a card is viewed (successful view)
  const increment = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.rpc("increment_daily_activity", {
        p_user_id: user!.id,
      });
      if (error) throw error;
      return data?.[0] as {
        cards_viewed_count: number;
        current_streak: number;
        longest_streak: number;
      };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["streak", user?.id] });
      qc.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });

  return {
    streak: streakQuery.data,
    isLoading: streakQuery.isLoading,
    refetch: streakQuery.refetch,
    incrementOnCardView: increment.mutateAsync,
  };
}
