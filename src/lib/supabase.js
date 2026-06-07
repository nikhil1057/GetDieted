const { createClient } = require('@supabase/supabase-js');
const config = require('../config');

// Service client — for server-side operations (bypasses RLS)
const supabaseAdmin = createClient(config.supabase.url, config.supabase.serviceKey);

// Creates a client scoped to a user's JWT (respects RLS)
function supabaseForUser(accessToken) {
  return createClient(config.supabase.url, config.supabase.anonKey, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}

module.exports = { supabaseAdmin, supabaseForUser };
