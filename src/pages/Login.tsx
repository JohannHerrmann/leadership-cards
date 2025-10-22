import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { useTranslation } from 'react-i18next'

export default function Login() {
  const { t } = useTranslation('common')
  const { user, signIn } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/dashboard" replace />

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setErrorMsg(null)
    const { error } = await signIn(form.email, form.password)
    setLoading(false)
    if (error) setErrorMsg(error)
    else navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-sm p-6">
      <h1 className="mb-4 text-2xl font-semibold">
        {t('auth.loginTitle', { defaultValue: 'Login' })}
      </h1>

      {errorMsg && (
        <div className="mb-3 rounded-md bg-red-50 p-3 text-red-700">{errorMsg}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email" required className="w-full rounded border p-2"
          placeholder={t('auth.email', { defaultValue: 'Email' })}
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <input
          type="password" required className="w-full rounded border p-2"
          placeholder={t('auth.password', { defaultValue: 'Password' })}
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
        />
        <button
          type="submit" disabled={loading}
          className="w-full rounded bg-blue-600 p-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading
            ? t('auth.loading', { defaultValue: 'Signing in…' })
            : t('auth.login', { defaultValue: 'Login' })}
        </button>
      </form>

      <div className="mt-4 space-y-2 text-center text-sm">
        <Link to="/request-reset" className="block text-blue-600 hover:underline">
          {t('auth.forgotPassword', { defaultValue: 'Forgot password?' })}
        </Link>
        <span>
          {t('auth.noAccount', { defaultValue: 'No account yet?' })}{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            {t('auth.register', { defaultValue: 'Register' })}
          </Link>
        </span>
      </div>
    </div>
  )
}
