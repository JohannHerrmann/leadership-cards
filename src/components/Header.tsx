import { useTranslation } from "react-i18next";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const { t, i18n } = useTranslation("common");
  const { userId } = useAuth();

  async function changeLang(next: "de" | "en") {
    await i18n.changeLanguage(next);
    localStorage.setItem("i18nextLng", next);
    // Persistiere in Supabase, falls eingeloggt
    if (userId) {
      await supabase.from("user_profiles").upsert(
        {
          id: userId,
          preferred_language: next,
        },
        { onConflict: "id" }
      );
    }
  }

  const current = (i18n.resolvedLanguage || "de").slice(0, 2) as "de" | "en";

  return (
    <header className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <h1 className="text-lg font-semibold">{t("appTitle")}</h1>
        <nav aria-label={t("language")}>
          <div className="flex items-center gap-2">
            <button
              className={`px-3 py-1 rounded-md border ${current === "de" ? "bg-primary-100 border-primary-500" : "border-gray-300"}`}
              onClick={() => changeLang("de")}
              aria-pressed={current === "de"}
            >
              🇩🇪 DE
            </button>
            <button
              className={`px-3 py-1 rounded-md border ${current === "en" ? "bg-primary-100 border-primary-500" : "border-gray-300"}`}
              onClick={() => changeLang("en")}
              aria-pressed={current === "en"}
            >
              🇬🇧 EN
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
