// src/components/dashboard/StatsRow.tsx
import { ShieldCheck, Star, Flame } from "lucide-react";

type StatItemProps = {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  color: string;
};

const StatItem = ({ icon, value, label, color }: StatItemProps) => (
  <div
    className={`flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm transition-transform hover:scale-105`}
  >
    <div className={`rounded-full bg-blue-100 p-3 ${color}`}>{icon}</div>
    <div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-sm font-medium text-gray-500">{label}</p>
    </div>
  </div>
);

export type Stats = {
  streak: number;
  cardsViewed: number;
  badges: number;
};

type StatsRowProps = {
  stats: Stats;
};

export const StatsRow = ({ stats }: StatsRowProps) => {
  return (
    <section aria-labelledby="stats-title">
      <h2 id="stats-title" className="sr-only">
        User Stats
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatItem
          icon={<Flame size={24} />}
          value={stats.streak}
          label="Day Streak"
          color="text-orange-500"
        />
        <StatItem
          icon={<Star size={24} />}
          value={stats.cardsViewed}
          label="Cards Viewed"
          color="text-yellow-500"
        />
        <StatItem
          icon={<ShieldCheck size={24} />}
          value={stats.badges}
          label="Badges"
          color="text-green-500"
        />
      </div>
    </section>
  );
};