const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');
const { success, error, ERR } = require('../lib/response');
const { supabaseAdmin } = require('../lib/supabase');

const router = Router();

// All plan routes require auth
router.use(requireAuth);

// POST /api/v1/plans — save a generated plan
router.post('/', async (req, res) => {
  const { plan_data, profile_snapshot } = req.body;
  if (!plan_data) return error(res, ERR.VALIDATION, 'plan_data is required');

  const { data, error: dbErr } = await supabaseAdmin
    .from('plans')
    .insert({ user_id: req.user.id, plan_data, profile_snapshot: profile_snapshot || null })
    .select()
    .single();

  if (dbErr) return error(res, ERR.INTERNAL, 'Failed to save plan', 500);
  return success(res, data, {}, 201);
});

// GET /api/v1/plans — list user's plans
router.get('/', async (req, res) => {
  const limit = Math.min(+(req.query.limit || 20), 50);
  const offset = +(req.query.offset || 0);

  const { data, error: dbErr, count } = await supabaseAdmin
    .from('plans')
    .select('id, created_at, profile_snapshot', { count: 'exact' })
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (dbErr) return error(res, ERR.INTERNAL, 'Failed to fetch plans', 500);
  return success(res, data, { total: count, limit, offset });
});

// GET /api/v1/plans/:id — get a single plan
router.get('/:id', async (req, res) => {
  const { data, error: dbErr } = await supabaseAdmin
    .from('plans')
    .select('*')
    .eq('id', req.params.id)
    .eq('user_id', req.user.id)
    .single();

  if (dbErr || !data) return error(res, ERR.NOT_FOUND, 'Plan not found', 404);
  return success(res, data);
});

// DELETE /api/v1/plans/:id — delete a plan
router.delete('/:id', async (req, res) => {
  const { error: dbErr } = await supabaseAdmin
    .from('plans')
    .delete()
    .eq('id', req.params.id)
    .eq('user_id', req.user.id);

  if (dbErr) return error(res, ERR.INTERNAL, 'Failed to delete plan', 500);
  return success(res, { deleted: true });
});

module.exports = router;
