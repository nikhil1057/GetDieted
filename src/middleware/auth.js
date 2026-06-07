const { supabaseAdmin } = require('../lib/supabase');
const { error, ERR } = require('../lib/response');

// Extracts and verifies Supabase JWT from Authorization header
// Sets req.user = { id, email, ... } on success
// For unauthenticated endpoints, use `optionalAuth` instead
async function requireAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) return error(res, ERR.AUTH, 'Missing Authorization header', 401);

  const { data, error: err } = await supabaseAdmin.auth.getUser(token);
  if (err || !data?.user) return error(res, ERR.AUTH, 'Invalid or expired token', 401);

  req.user = data.user;
  req.accessToken = token;
  next();
}

// Same as requireAuth but doesn't block — sets req.user to null if no token
async function optionalAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) { req.user = null; return next(); }

  const { data, error: err } = await supabaseAdmin.auth.getUser(token);
  req.user = (!err && data?.user) ? data.user : null;
  req.accessToken = token;
  next();
}

function extractToken(req) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return null;
  return auth.slice(7);
}

module.exports = { requireAuth, optionalAuth };
