import { memo } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
// WICHTIG: der Hook kommt aus dem Context:
import { useAuth } from "@/contexts/AuthContext";
import StreakDisplay from "@/components/dashboard/StreakDisplay";

const Header = memo(function Header() {
  const { t, i18n } = useTranslation("common");
  const navigate = useNavigate();
  const { isAuthenticated, loading, signOut } = useAuth();

  // ✅ Safe language accessor (verhindert startsWith auf undefined)
  const lang = (i18n?.language ?? localStorage.getItem("preferred_language") ?? "de").toString();

  async function handleLogout() {
    await signOut();
    navigate("/login", { replace: true });
  }

  function toggleLanguage() {
    const next = lang.startsWith("de") ? "en" : "de";
    i18n?.changeLanguage?.(next);
    try { localStorage.setItem("preferred_language", next); } catch {}
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 py-3">
        <button className="flex items-center gap-3" onClick={() => navigate("/")}>
          <div aria-hidden className="h-8 w-8 rounded-lg bg-blue-600 shadow-sm" />
          <span className="font-semibold text-gray-900 tracking-tight">LeaderShipCards</span>
        </button>

        <div className="hidden sm:block">
          <StreakDisplay />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm shadow-sm hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={t("languageToggle") ?? "Toggle language"}
          >
            {lang.startsWith("de") ? "🇩🇪 DE" : "🇬🇧 EN"}
          </button>

          {!loading && isAuthenticated && (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-500"
              aria-label={t("logout", "Logout")}
            >
              {t("logout", "Logout")}
            </button>
          )}
        </div>
      </div>
    </header>
  );
});

export default Header;
