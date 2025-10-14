// src/pages/Login.tsx
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const { t } = useTranslation();
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMsg(error ? error.message : t("common:login", { defaultValue: "Eingeloggt." }));
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-4" aria-describedby="login-help">
      <label className="block">
        <span className="block text-sm font-medium">Email</span>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-md border px-3 py-2"
        />
      </label>
      <label className="block">
        <span className="block text-sm font-medium">{t("common:password", { defaultValue: "Passwort" })}</span>
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-md border px-3 py-2"
        />
      </label>
      <button className="w-full rounded-md bg-blue-600 px-3 py-2 font-semibold text-white hover:bg-blue-700">
        {t("common:login", { defaultValue: "Login" })}
      </button>
      {msg && (
        <p role="status" id="login-help" className="text-sm text-gray-700">
          {msg}
        </p>
      )}
    </form>
  );
}
