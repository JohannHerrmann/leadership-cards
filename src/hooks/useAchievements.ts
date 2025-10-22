import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";

/**
 * An achievement represents a milestone the user can unlock by reaching a
 * certain streak length or number of viewed cards.  These entities mirror the
 * `achievements` table defined in the Supabase schema.  Optional
 * descriptions allow the UI to provide additional context.
 */
export type Achievement = {
  id: string;
  slug: string;
  name_de: string;
  name_en: string;
  description_de?: string;
  description_en?: string;
  icon?: string;
  requirement_type: "streak" | "cards_viewed";
  requirement_value: number;
};

/**
 * Hook to load all achievements, determine which ones the current user has
 * already unlocked and to grant new achievements when conditions are met.
 *
 * The hook depends on the authenticated user ID provided by `useAuth()`.
 */
export function useAchievements() {
  const { userId } = useAuth();
  const qc = useQueryClient();

  // Fetch the full list of available achievements.  This query does not
  // depend on the user.
  const { data: allAchievements } = useQuery({
    queryKey: ["achievements"],
    queryFn: async (): Promise<Achievement[]> => {
      const { data, error } = await supabase.from("achievements").select("*");
      if (error) throw error;
      return data as Achievement[];
    },
  });

  // Fetch the IDs of achievements the current user has already unlocked.
  const { data: myUnlocked } = useQuery({
    queryKey: ["user_achievements", userId],
    queryFn: async () => {
      if (!userId) return new Set<string>();
      const { data, error } = await supabase
        .from("user_achievements")
        .select("achievement_id")
        .eq("user_id", userId);
      if (error) throw error;
      return new Set((data ?? []).map((r: any) => r.achievement_id as string));
    },
    enabled: !!userId,
  });

  // Mutation to insert a new row into user_achievements.  Duplicate inserts
  // should be ignored (unique constraint), other errors will be thrown.
  const grantMutation = useMutation({
    mutationFn: async (achievementId: string) => {
      if (!userId) return;
      const payload = { user_id: userId, achievement_id: achievementId };
      const { error } = await supabase.from("user_achievements").insert(payload);
      if (error && !/duplicate key|unique constraint/i.test(error.message)) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user_achievements", userId] });
    },
  });

  /**
   * Check all achievements against the user's current stats (streak and total
   * cards viewed) and grant any that are newly satisfied.  Returns an array of
   * achievements that were unlocked in this call.
   */
  const checkAndGrant = async (): Promise<Achievement[]> => {
    if (!userId || !allAchievements || !myUnlocked) return [];

    // Load the user's current stats from the profile.
    const { data: profile, error } = await supabase
      .from("user_profiles")
      .select("current_streak,total_cards_viewed")
      .eq("id", userId)
      .single();
    if (error) throw error;

    const unlocked: Achievement[] = [];
    for (const achievement of allAchievements) {
      if (myUnlocked.has(achievement.id)) continue;
      const ok =
        (achievement.requirement_type === "streak" && profile.current_streak >= achievement.requirement_value) ||
        (achievement.requirement_type === "cards_viewed" && profile.total_cards_viewed >= achievement.requirement_value);
      if (ok) {
        await grantMutation.mutateAsync(achievement.id);
        unlocked.push(achievement);
      }
    }
    return unlocked;
  };

  return {
    allAchievements,
    myUnlockedIds: myUnlocked,
    checkAndGrant,
  };
}