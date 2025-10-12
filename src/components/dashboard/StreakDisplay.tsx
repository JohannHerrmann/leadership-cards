import { useStreak } from "../../hooks/useStreak";

export default function StreakDisplay() {
  const { streak, isLoading } = useStreak();
  if (isLoading || !streak) return null;

  return (
    <div
      aria-label="Streak"
      className="inline-flex items-center gap-2 rounded-xl bg-white shadow-lg px-3 py-2"
    >
      <span role="img" aria-label="fire">
        🔥
      </span>
      <span className="font-semibold">{streak.current_streak}</span>
      <span className="text-sm text-gray-500">Tage</span>
      <span className="sr-only">Du hast {streak.current_streak} Tage am Stück gelernt.</span>
    </div>
  );
}
