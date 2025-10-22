import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function AuthDebug() {
  const [session, setSession] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    const u = session?.user
    if (!u) return setProfile(null)
    supabase.from('user_profiles').select('*').eq('id', u.id).single()
      .then(({ data, error }) => { error ? setError(error.message) : setProfile(data) })
  }, [session])

  return (
    <div style={{ padding: 16 }}>
      <h1>Auth Debug</h1>
      <pre>{JSON.stringify({
        VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
        VITE_SUPABASE_ANON_KEY: (import.meta.env.VITE_SUPABASE_ANON_KEY||'').slice(0,12)+'…',
      }, null, 2)}</pre>
      <h2>Session</h2><pre>{JSON.stringify(session, null, 2)}</pre>
      <h2>Profile</h2>{error ? <p style={{color:'crimson'}}>{error}</p> : <pre>{JSON.stringify(profile, null, 2)}</pre>}
    </div>
  )
}
