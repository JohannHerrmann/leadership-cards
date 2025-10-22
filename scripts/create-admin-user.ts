// scripts/create-admin-user.ts
import { createClient } from '@supabase/supabase-js'

const url = process.env.VITE_SUPABASE_URL!
const service = process.env.SUPABASE_SERVICE_ROLE_KEY!  // NUR lokal
const admin = createClient(url, service, { auth: { autoRefreshToken: false, persistSession: false } })

;(async () => {
  const email = 'dein.admin@domain.tld'
  const password = 'EinSicheresTestPasswort123!'
  const { data, error } = await admin.auth.admin.createUser({
    email, password, email_confirm: true
  })
  if (error) throw error

  const userId = data.user?.id!
  // Profil direkt anlegen/aktualisieren:
  const { error: upsertErr } = await admin.from('user_profiles').upsert({
    id: userId,
    email,
    is_admin: true,
    subscription_tier: 'free',
    preferred_language: 'de'
  })
  if (upsertErr) throw upsertErr

  console.log('Admin user ready:', userId)
})()
