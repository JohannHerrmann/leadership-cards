// FILE: src/pages/AuthCallback.tsx
import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function AuthCallback() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState('Verifiziere…');

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        setMsg(error.message);
        return;
      }
      // If this is password recovery flow, Supabase requires user to set new password separately.
      // We just route to onboarding/home depending on profile state later.
      setMsg('Erfolgreich! Weiterleitung…');
      setTimeout(() => navigate('/', { replace: true }), 600);
    })();
  }, [navigate]);

  return <div className="p-8 text-center">{msg}</div>;
}
