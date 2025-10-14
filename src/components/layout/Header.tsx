// components/layout/Header.tsx
import { memo, useCallback } from "react";
import { useTranslation } from "react-i18next";

type HeaderProps = {
  user?: { name?: string; tier?: "free" | "premium" };
  onLanguagePersist?: (lng: "de" | "en") => void; // optional: persist to DB
};

export const Header = memo(function Header({ user, onLanguagePersist }: HeaderProps) {
  const { t, i18n } = useTranslation();

  const switchLang = useCallback(
    async (lng: "de" | "en") => {
      await i18n.changeLanguage(lng); // Live-Toggle ohne Reload
      localStorage.setItem("preferred_language", lng);
      onLanguagePersist?.(lng);
    },
    [i18n, onLanguagePersist]
  );

  return (
    <header
      className="w-full sticky top-0 z-40 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75 border-b border-gray-100"
      aria-label={t("common:header")}
    >
      <div className="mx-auto max-w-screen-xl px-4 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <div aria-hidden className="h-8 w-8 rounded-lg bg-blue-500" />
          <span className="font-semibold text-gray-900 tracking-tight">LeaderShipCards</span>
          {user?.tier === "premium" && (
            <span
              className="ml-2 inline-flex items-center gap-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1"
              aria-label={t("common:premiumBadge")}
              title={t("common:premiumBadge")}
            >
              ⭐ {t("common:premium")}
            </span>
          )}
        </div>

        {/* Right: Language Switch + User */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex rounded-lg border border-gray-200 overflow-hidden"
            role="group"
            aria-label={t("common:languageToggle")}
          >
            <button
              type="button"
              onClick={() => switchLang("de")}
              className={[
                "px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                i18n.language.startsWith("de") ? "bg-gray-100" : "bg-white",
              ].join(" ")}
              aria-pressed={i18n.language.startsWith("de")}
              aria-label={t("common:language.de")}
            >
              <span aria-hidden className="mr-1">
                🇩🇪
              </span>{" "}
              DE
            </button>
            <button
              type="button"
              onClick={() => switchLang("en")}
              className={[
                "px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                i18n.language.startsWith("en") ? "bg-gray-100" : "bg-white",
              ].join(" ")}
              aria-pressed={i18n.language.startsWith("en")}
              aria-label={t("common:language.en")}
            >
              <span aria-hidden className="mr-1">
                🇬🇧
              </span>{" "}
              EN
            </button>
          </div>

          <div className="ml-2">
            <span className="sr-only">{t("common:userMenu")}</span>
            <div
              className="h-8 w-8 rounded-full bg-gray-200 ring-1 ring-gray-300"
              aria-hidden
              title={user?.name ?? "User"}
            />
          </div>
        </div>
      </div>
    </header>
  );
});
