// src/pages/Home.tsx
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <main className="min-h-[calc(100dvh-64px)]">
      <section className="mx-auto max-w-screen-xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Lerne Führung in <span className="text-blue-600">täglichen Mikroschritten</span>.
            </h1>
            <p className="mt-4 text-gray-600">
              Tägliche Lernkarte, Streaks, Achievements – alles in einem klaren, fokussierten Interface.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="/register" className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-white font-medium shadow hover:bg-blue-700">
                {t('common:getStarted', { defaultValue: 'Jetzt starten' })}
              </a>
              <a href="/archive" className="inline-flex items-center rounded-xl border px-4 py-2 font-medium hover:bg-gray-50">
                {t('common:viewCards', { defaultValue: 'Karten ansehen' })}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-lg">
            <div className="text-sm text-gray-500 mb-2">Tages-Karte</div>
            <div className="rounded-xl border p-5">
              <div className="text-xs text-gray-500">🎯 Leadership Basics</div>
              <h3 className="mt-1 text-xl font-semibold">Aktives Zuhören</h3>
              <p className="mt-2 text-gray-700 leading-relaxed">
                Gib deinem Gegenüber volle Aufmerksamkeit, fasse zusammen, stelle offene Fragen.
              </p>
              <button className="mt-4 w-full rounded-lg border px-3 py-2 text-sm hover:bg-gray-50">Praxis-Tipp zeigen</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
