// scripts/create-demo-user.ts
import { config } from 'dotenv';
config({ path: '.env.admin' }); // <-- lädt deine .env.admin

import { createClient } from '@supabase/supabase-js';

const url = process.env.VITE_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url)  throw new Error('Missing VITE_SUPABASE_URL (from .env.admin)');
if (!service) throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY (from .env.admin)');

console.log('[create-demo-user] Using URL:', url);
console.log('[create-demo-user] Service key prefix:', service.slice(0, 8) + '…');

const admin = createClient(url, service, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// ⚠️ Test-Zugangsdaten hier anpassen:
const email = 'test.user@example.com';
const password = 'TestPassw0rd!';

(async () => {
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) throw error;

  const userId = data.user?.id!;
  const { error: upsertErr } = await admin.from('user_profiles').upsert({
    id: userId,
    email,
    is_admin: true,
    subscription_tier: 'free',
    preferred_language: 'de',
  });
  if (upsertErr) throw upsertErr;

  console.log('✅ Admin/Test-User erstellt:', { userId, email });
})();
