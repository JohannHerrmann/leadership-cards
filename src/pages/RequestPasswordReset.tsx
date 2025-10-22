// FILE: src/pages/RequestPasswordReset.tsx
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';

export default function RequestPasswordReset() {
  const { t } = useTranslation('common');
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const { error } = await sendPasswordReset(email);
    if (error) setErr(error);
    else setMsg(t('auth.resetSent'));
  }

  return (
    <div className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-semibold mb-4">{t('auth.resetTitle')}</h1>
      {err && <div className="mb-3 rounded-md bg-red-50 p-3 text-red-700">{err}</div>}
      {msg && <div className="mb-3 rounded-md bg-green-50 p-3 text-green-700">{msg}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="email"
          required
          className="w-full rounded border p-2"
          placeholder={t('auth.email') ?? 'Email'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="w-full rounded bg-blue-600 p-2 font-medium text-white hover:bg-blue-700">
          {t('auth.sendReset')}
        </button>
      </form>
    </div>
  );
}
