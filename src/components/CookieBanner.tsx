import { useEffect, useState } from "react";

const KEY = "cookie-consent-v1";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem(KEY);
    if (!stored) setVisible(true);
  }, []);

  if (!visible) return null;

  function acceptEssentials() {
    localStorage.setItem(
      KEY,
      JSON.stringify({ essential: true, analytics: false, ts: Date.now() })
    );
    setVisible(false);
  }
  function acceptAnalytics() {
    localStorage.setItem(KEY, JSON.stringify({ essential: true, analytics: true, ts: Date.now() }));
    // TODO: init analytics here (PostHog/Plausible) – nur wenn analytics=true
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-3xl rounded-t-xl border bg-white p-4 shadow-lg">
      <p className="mb-3 text-sm">
        Wir verwenden nur essenzielle Cookies für Login/Session. Optionale Analytics kannst du
        aktivieren.
      </p>
      <div className="flex gap-2">
        <button onClick={acceptEssentials} className="rounded-md border px-3 py-2">
          Nur essenziell
        </button>
        <button
          onClick={acceptAnalytics}
          className="rounded-md bg-primary-600 px-3 py-2 text-white"
        >
          Analytics erlauben
        </button>
        <a href="/datenschutz" className="ml-auto underline">
          Datenschutz
        </a>
      </div>
    </div>
  );
}
