// src/pages/Home.tsx
import { useState, lazy, Suspense, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlipCard } from "@/components/cards/FlipCard";
import { Header } from "@/components/layout/Header";

const CardModal = lazy(() => import("@/components/cards/CardModal"));

type CardLite = {
  id: string;
  title: string;
  theory: string;
  practice: string;
  category?: { name: string; premium?: boolean };
};

export default function Home() {
  const { t, i18n } = useTranslation();
  const [flipped, setFlipped] = useState(false);
  const [showModal, setShowModal] = useState(false);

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
        <section aria-labelledby="daily" className="mb-8">
          <h2 id="daily" className="text-lg font-semibold">
            {t("hello")}
          </h2>

          <FlipCard
            front={<div className="h-80 p-4">{card.theory}</div>}
            back={<div className="h-80 p-4">{card.practice}</div>}
            isFlipped={flipped}
            onFlip={setFlipped}
            className="bg-white"
            aria-label="Daily Card"
          />
        </section>

        <div className="mt-4 flex gap-2">
          <button className="rounded-lg bg-blue-600 text-white px-4 py-2 text-sm" aria-label="Next">
            Next
          </button>
          <button className="rounded-lg border px-4 py-2 text-sm" aria-label="Archive">
            Archive
          </button>
        </div>
      </main>

      <Suspense fallback={null}>
        {showModal && <CardModal cardId={card.id} onClose={() => setShowModal(false)} />}
      </Suspense>
    </div>
  );
}
