// src/pages/Home.tsx
import { useMemo } from "react";
import useTranslation from "react-i18next";
import { StatsRow, Stats } from "@/components/dashboard/StatsRow";
import { DailyCard } from "@/components/dashboard/DailyCard";

// Mock data for demonstration purposes
const mockStats: Stats = {
  streak: 7,
  cardsViewed: 23,
  badges: 2,
};

export default function Home() {
  const { t, i18n } = useTranslation.useTranslation();

  const card = useMemo(
    () => ({
      id: "demo-1",
      title: i18n.language.startsWith("de") ? "Aktives Zuhören" : "Active Listening",
      theory: i18n.language.startsWith("de")
        ? "Aktives Zuhören bedeutet, dem Gesprächspartner die volle Aufmerksamkeit zu schenken, um nicht nur die Worte, sondern auch die Emotionen dahinter zu verstehen."
        : "Active listening means giving the speaker your full attention to understand not just the words, but the emotions behind them.",
      practice: i18n.language.startsWith("de")
        ? "Fassen Sie heute in einem Gespräch die Aussagen Ihres Gegenübers mit eigenen Worten zusammen, bevor Sie antworten. Fragen Sie: 'Habe ich das richtig verstanden, dass...?'"
        : "In a conversation today, summarize what the other person said in your own words before you reply. Ask: 'Did I understand correctly that...?'",
      category: { name: t("Leadership Basics") },
    }),
    [i18n.language, t]
  );

  const handleNextCard = () => {
    // In a real app, this would trigger fetching the next card
    alert("Fetching next card...");
  };

  return (
    <div className="min-h-dvh bg-gray-100 text-gray-900">
      <main className="mx-auto max-w-screen-lg px-4 pt-8 pb-20 md:px-8">
        {/* Gamified Stats Row */}
        <div className="mb-8">
          <StatsRow stats={mockStats} />
        </div>

        {/* Daily Card Section */}
        <section aria-labelledby="daily-card-title">
          <h2 id="daily-card-title" className="sr-only">
            {t("Your Daily Leadership Card")}
          </h2>
          <DailyCard card={card} onNextCard={handleNextCard} />
        </section>
      </main>
    </div>
  );
}
