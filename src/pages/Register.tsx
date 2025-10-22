// FILE: src/pages/Register.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';

export default function Register() {
  const { t } = useTranslation('common');
  const { signUp } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErr(null);
    const { error } = await signUp(form.email, form.password);
    setSubmitting(false);
    if (error) setErr(error);
    else
      setMsg(t('auth.checkInbox', 'Check your inbox to confirm your email.'));
  }

  return (
    <div className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-semibold mb-4">{t('auth.registerTitle')}</h1>
      {err && <div className="mb-3 rounded-md bg-red-50 p-3 text-red-700">{err}</div>}
      {msg && <div className="mb-3 rounded-md bg-green-50 p-3 text-green-700">{msg}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="email"
          required
          className="w-full rounded border p-2"
          placeholder={t('auth.email') ?? 'Email'}
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <input
          type="password"
          required
          minLength={8}
          className="w-full rounded border p-2"
          placeholder={t('auth.password') ?? 'Password'}
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
        />
        <button
          disabled={submitting}
          className="w-full rounded bg-blue-600 p-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {t('auth.createAccount')}
        </button>
      </form>
      <div className="mt-2 text-sm">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="text-blue-600 hover:underline">
          {t('auth.login')}
        </Link>
      </div>
    </div>
  );
}
