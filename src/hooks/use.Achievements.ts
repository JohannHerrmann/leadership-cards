import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export type Achievement = {
  id: string;
  slug: string;
  name_de: string;
  name_en: string;
  description_de?: string;
  description_en?: string;
  icon?: string;
  requirement_type: 'streak' | 'cards_viewed';
  requirement_value: number;
};

export function useAchievements() {
  const { user } = useUser();
  const qc = useQueryClient();

  const { data: allAchievements } = useQuery({
    queryKey: ['achievements'],
    queryFn: async (): Promise<Achievement[]> => {
      const { data, error } = await supabase.from('achievements').select('*');
      if (error) throw error;
      return data as Achievement[];
    },
  });

  const { data: myUnlocked } = useQuery({
    queryKey: ['user_achievements', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_achievements')
        .select('achievement_id')
        .eq('user_id', user!.id);
      if (error) throw error;
      return new Set((data ?? []).map((r: any) => r.achievement_id as string));
    },
    enabled: !!user?.id,
  });

  const grantMutation = useMutation({
    mutationFn: async (achievement_id: string) => {
      const payload = { user_id: user!.id, achievement_id };
      const { error } = await supabase.from('user_achievements').insert(payload).select().single();
      if (error && !/duplicate key value|unique constraint/.test(error.message)) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['user_achievements', user?.id] });
    }
  });

  // call this after incrementOnCardView()
  const checkAndGrant = async () => {
    if (!user?.id || !allAchievements || !myUnlocked) return [];

    // load current stats
    const { data: prof, error } = await supabase
      .from('user_profiles')
      .select('current_streak,total_cards_viewed')
      .eq('id', user.id)
      .single();
    if (error) throw error;

    const newlyUnlocked: Achievement[] = [];
    for (const a of allAchievements) {
      if (myUnlocked.has(a.id)) continue;
      const ok =
        (a.requirement_type === 'streak' && prof.current_streak >= a.requirement_value) ||
        (a.requirement_type === 'cards_viewed' && prof.total_cards_viewed >= a.requirement_value);
      if (ok) {
        await grantMutation.mutateAsync(a.id);
        newlyUnlocked.push(a);
      }
    }
    return newlyUnlocked;
  };

  return {
    allAchievements,
    myUnlockedIds: myUnlocked,
    checkAndGrant,
  };
}
function useUser(): { user: any; } {
    throw new Error('Function not implemented.');
}

