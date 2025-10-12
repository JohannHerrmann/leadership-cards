// scripts/create-demo-user.ts
import { createClient } from "@supabase/supabase-js";

const url = process.env.VITE_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!; // NICHT ins Frontend!
const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

(async () => {
  const { data, error } = await admin.auth.admin.createUser({
    email: "matthias_herrmann87@gmx.de",
    password: "M@tthias1705",
    email_confirm: true,
  });
  if (error) throw error;
  console.log("Created:", data.user?.id);
})();
