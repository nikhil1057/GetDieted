const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');
const { success, error, ERR } = require('../lib/response');
const { supabaseAdmin } = require('../lib/supabase');

const router = Router();
router.use(requireAuth);

// GET /api/v1/profile
router.get('/', async (req, res) => {
  const { data, error: dbErr } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('user_id', req.user.id)
    .single();

  if (dbErr || !data) return error(res, ERR.NOT_FOUND, 'Profile not found', 404);
  return success(res, data);
});

// PUT /api/v1/profile — create or update
router.put('/', async (req, res) => {
  const { weight, height, age, gender, diet, activity, goal, notes, proteinPowder } = req.body;

  const profile = {
    user_id: req.user.id,
    weight: weight ? +weight : null,
    height: height ? +height : null,
    age: age ? +age : null,
    gender: gender || null,
    diet: diet || null,
    activity: activity || null,
    goal: goal || null,
    notes: (notes || '').slice(0, 500),
    protein_powder: !!proteinPowder,
    updated_at: new Date().toISOString(),
  };

  const { data, error: dbErr } = await supabaseAdmin
    .from('profiles')
    .upsert(profile, { onConflict: 'user_id' })
    .select()
    .single();

  if (dbErr) return error(res, ERR.INTERNAL, 'Failed to save profile', 500);
  return success(res, data);
});

module.exports = router;
