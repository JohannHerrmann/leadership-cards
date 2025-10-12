// pages/Home.tsx
import { useState, lazy, Suspense, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlipCard } from "@/components/cards/FlipCard";
import { Header } from "@/components/layout/Header";

// Codesplitting: Modal nur bei Bedarf laden
const CardModal = lazy(() => import("@/components/cards/CardModal")); // create later
// Optional: CardPreview ebenfalls lazy laden, wenn Archiv/Listenbereich groß wird
// const CardPreview = lazy(() => import("@/components/cards/CardPreview"));

type CardLite = {
  id: string;
  title: string;
  theory: string;
  practice: string;
  category?: { name: string; premium?: boolean };
};

export default function Home() {
  const { t, i18n } = useTranslation(["dashboard", "common"]);
  const [flipped, setFlipped] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Demo/Dummy-Card – in echt via Query (Supabase/React Query)
  const card: CardLite = useMemo(
    () => ({
      id: "demo-1",
      title: i18n.language.startsWith("de") ? "Aktives Zuhören" : "Active Listening",
      theory: i18n.language.startsWith("de")
        ? "Aktives Zuhören bedeutet volle Aufmerksamkeit, Nachfragen und Zusammenfassen."
        : "Active listening means full attention, probing questions, and summarizing.",
      practice: i18n.language.startsWith("de")
        ? "Heute: 70% Blickkontakt, nicht unterbrechen, am Ende paraphrasieren."
        : "Today: 70% eye contact, no interruptions, paraphrase at the end.",
      category: { name: "Leadership Basics", premium: false },
    }),
    [i18n.language]
  );

  return (
    <div className="min-h-dvh bg-gray-50 text-gray-900">
      <Header user={{ name: "Matthias", tier: "premium" }} />

      <main className="mx-auto max-w-screen-lg px-4 pt-6 pb-16">
        {/* Stats Row */}
        <section aria-labelledby="stats" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <h2 id="stats" className="sr-only">
            {t("dashboard:stats")}
          </h2>
          <StatCard label={t("dashboard:streak")} value="🔥 7" />
          <StatCard label={t("dashboard:cardsViewed")} value="📚 23" />
          <StatCard label={t("dashboard:badges")} value="🏆 2" />
        </section>

        {/* Daily Card */}
        <section aria-labelledby="daily" className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 id="daily" className="text-lg font-semibold">
              {t("dashboard:dailyCard")}
            </h2>
            <button
              className="text-sm text-blue-600 hover:text-blue-700 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md px-2 py-1"
              onClick={() => setShowModal(true)}
              aria-label={t("dashboard:openInModal")}
            >
              {t("dashboard:openInModal")}
            </button>
          </div>

          <FlipCard
            front={
              <article className="h-80 grid grid-rows-[auto,1fr,auto]">
                <header className="flex items-center justify-between mb-2">
                  <span className="text-xs inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                    {card.category?.name}
                    {card.category?.premium && (
                      <span aria-hidden title="Premium">
                        ⭐
                      </span>
                    )}
                  </span>
                  <button
                    className="text-xs text-gray-500 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-2 py-1"
                    aria-label={t("dashboard:showPractice")}
                  >
                    {t("dashboard:front")}
                  </button>
                </header>
                <div className="overflow-auto pr-1">
                  <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                  <p className="leading-relaxed text-gray-800">{card.theory}</p>
                </div>
                <footer className="mt-3 text-xs text-gray-500">
                  {t("dashboard:cardCount", { index: 3, total: 40 })}
                </footer>
              </article>
            }
            back={
              <article
                className="h-80 grid grid-rows-[auto,1fr,auto]"
                aria-label={t("dashboard:practiceTip")}
              >
                <header className="flex items-center justify-between mb-2">
                  <span className="text-xs inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-50 text-blue-700">
                    💡 {t("dashboard:practice")}
                  </span>
                  <button
                    className="text-xs text-gray-500 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-2 py-1"
                    aria-label={t("dashboard:showTheory")}
                  >
                    {t("dashboard:back")}
                  </button>
                </header>
                <div className="overflow-auto pr-1">
                  <p className="leading-relaxed text-gray-800">{card.practice}</p>
                </div>
                <footer className="mt-3 text-xs text-gray-500">{t("dashboard:tapToFlip")}</footer>
              </article>
            }
            isFlipped={flipped}
            onFlip={setFlipped}
            className="bg-white"
            aria-label={t("dashboard:dailyCard")}
          />

          <div className="mt-4 flex gap-2">
            <button
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 text-white px-4 py-2 text-sm font-medium shadow-lg hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={t("dashboard:nextCard")}
            >
              {t("dashboard:nextCard")}
            </button>
            <button
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-900 px-4 py-2 text-sm font-medium hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={t("dashboard:goToArchive")}
            >
              {t("dashboard:goToArchive")}
            </button>
          </div>
        </section>

        {/* (Optional) Popular/Archive previews could be lazy loaded */}
        {/* <Suspense fallback={<div className="h-24 bg-gray-100 rounded-xl" />}><CardPreview ... /></Suspense> */}
      </main>

      {/* Lazy Modal (Code-Splitting) */}
      <Suspense fallback={null}>
        {showModal && <CardModal cardId={card.id} onClose={() => setShowModal(false)} />}
      </Suspense>
    </div>
  );
}

/** Small, reusable stat pill */
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="rounded-xl bg-white shadow-lg p-4"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
