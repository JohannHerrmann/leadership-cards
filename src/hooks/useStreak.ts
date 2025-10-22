import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";

export function useStreak() {
  const { userId, loading } = useAuth();
  const qc = useQueryClient();

  const streakQuery = useQuery({
    queryKey: ["streak", userId],
    enabled: !!userId && !loading,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_profiles")
        .select(
          "current_streak,longest_streak,last_activity_date,total_cards_viewed"
        )
        .eq("id", userId)
        .single();
      if (error) throw error;
      return data;
    },
  });

  const increment = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.rpc("increment_daily_activity", {
        p_user_id: userId,
      });
      if (error) throw error;
      return data?.[0];
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["streak", userId] });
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
