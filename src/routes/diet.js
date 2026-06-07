const { Router } = require('express');
const { v4: uuidv4 } = require('uuid');
const { optionalAuth } = require('../middleware/auth');
const { dietLimiter } = require('../middleware/rateLimiter');
const { success, error, ERR } = require('../lib/response');
const { calculateTDEE, calculateBMI } = require('../lib/tdee');
const { buildDietPrompt } = require('../services/prompt');
const { generateDietPlan, streamDietPlan } = require('../services/anthropic');

const router = Router();

// Activity level mapping (frontend labels → backend keys)
const ACTIVITY_MAP = {
  'Sedentary (desk job, little/no exercise)': 'sedentary',
  'Lightly active (light exercise 1-3 days/week)': 'lightly_active',
  'Moderately active (moderate exercise 3-5 days/week)': 'moderately_active',
  'Very active (hard exercise 6-7 days/week)': 'very_active',
  'Extra active (physical job + hard exercise)': 'extra_active',
  'sedentary': 'sedentary',
  'lightly_active': 'lightly_active',
  'moderately_active': 'moderately_active',
  'very_active': 'very_active',
  'extra_active': 'extra_active',
};

// POST /api/v1/diet — generate a diet plan (works for guests + authenticated users)
router.post('/', optionalAuth, dietLimiter, async (req, res) => {
  const { weight, height, age, gender, diet, activity, goal, notes, proteinPowder, tdee, planDays } = req.body;

  const missing = [];
  if (!weight || isNaN(weight)) missing.push('weight');
  if (!height || isNaN(height)) missing.push('height');
  if (!age || isNaN(age)) missing.push('age');
  if (!gender) missing.push('gender');
  if (!diet) missing.push('diet');
  if (!activity) missing.push('activity');
  if (!goal) missing.push('goal');

  if (missing.length) return error(res, ERR.VALIDATION, `Missing or invalid fields: ${missing.join(', ')}`);

  const { bmi, category: bmiCategory } = calculateBMI(+weight, +height);
  const activityKey = ACTIVITY_MAP[activity] || 'moderately_active';
  const calculatedTDEE = tdee || calculateTDEE(+weight, +height, +age, gender, activityKey);

  const profile = {
    weight: +weight, height: +height, age: +age, gender, diet, activity, goal,
    notes: (notes || '').slice(0, 500),
    proteinPowder: !!proteinPowder,
    planDays: Math.min(Math.max(+(planDays || 7), 1), 7),
    tdee: calculatedTDEE, bmi, bmiCategory,
  };

  try {
    const prompt = buildDietPrompt(profile);
    const result = await generateDietPlan(prompt);

    return success(res, {
      plan_id: uuidv4(),
      profile: { weight: profile.weight, height: profile.height, age: profile.age, gender, bmi, bmiCategory, tdee: calculatedTDEE },
      ...result.plan,
    }, { model: result.model, cached: result.cached, generated_at: new Date().toISOString() });
  } catch (err) {
    console.error('Diet generation error:', err.message);
    return error(res, ERR.UPSTREAM, 'Failed to generate diet plan. Try again.', 502);
  }
});

// POST /api/v1/diet/stream — SSE streaming
router.post('/stream', optionalAuth, dietLimiter, async (req, res) => {
  const { weight, height, age, gender, diet, activity, goal, notes, proteinPowder, tdee, planDays } = req.body;

  const missing = [];
  if (!weight || isNaN(weight)) missing.push('weight');
  if (!height || isNaN(height)) missing.push('height');
  if (!age || isNaN(age)) missing.push('age');
  if (!gender) missing.push('gender');
  if (!diet) missing.push('diet');
  if (!activity) missing.push('activity');
  if (!goal) missing.push('goal');

  if (missing.length) return error(res, ERR.VALIDATION, `Missing or invalid fields: ${missing.join(', ')}`);

  const { bmi, category: bmiCategory } = calculateBMI(+weight, +height);
  const calculatedTDEE = tdee || calculateTDEE(+weight, +height, +age, gender, activity);

  const profile = {
    weight: +weight, height: +height, age: +age, gender, diet, activity, goal,
    notes: (notes || '').slice(0, 500), proteinPowder: !!proteinPowder,
    tdee: calculatedTDEE, bmi, bmiCategory,
  };

  // Set up SSE
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  try {
    const prompt = buildDietPrompt(profile);
    await streamDietPlan(prompt, (chunk) => {
      res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
    });
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
    res.end();
  }
});

// POST /api/v1/diet/test — returns mock data for frontend testing (no Claude call)
router.post('/test', (req, res) => {
  return success(res, {
    plan_id: 'test-' + Date.now(),
    profile: { weight: 83, height: 172, age: 30, gender: 'Male', bmi: 28.1, bmiCategory: 'Overweight', tdee: 2420 },
    summary: { target_calories: 1920, protein_g: 140, carbs_g: 192, fat_g: 64, fiber_g: 30, weekly_loss_kg: 0.5 },
    days: [
      { day: 1, total_calories: 1920, meals: [
        { time: '6:30 AM', type: 'early_morning', name: 'Protein Shake', items: ['Whey protein powder (30g)', 'Water (250ml)', '1 small banana'], calories: 180, protein_g: 25 },
        { time: '8:30 AM', type: 'breakfast', name: 'Poha with Vegetables', items: ['Poha (flattened rice) - 1 cup', 'Mixed vegetables (peas, carrots)', 'Peanuts - 1 tbsp', 'Curry leaves'], calories: 280, protein_g: 8 },
        { time: '11:00 AM', type: 'mid_morning_snack', name: 'Boiled Egg White Chaat', items: ['3 egg whites', 'Cucumber - 1 cup chopped', 'Tomato - 1 small', 'Chaat masala'], calories: 120, protein_g: 12 },
        { time: '1:30 PM', type: 'lunch', name: 'Dal Tadka with Roti and Salad', items: ['Moong dal - 1 cup cooked', 'Whole wheat roti - 2 medium', 'Mixed vegetable salad', '1 tsp ghee'], calories: 450, protein_g: 18 },
        { time: '5:00 PM', type: 'evening_snack', name: 'Protein Shake', items: ['Whey protein powder (30g)', 'Low-fat milk (200ml)', 'Cinnamon powder'], calories: 220, protein_g: 30 },
        { time: '8:00 PM', type: 'dinner', name: 'Palak Paneer with Cauliflower Rice', items: ['Palak (spinach) - 2 cups', 'Paneer - 100g', 'Cauliflower rice - 1 cup', 'Onion, tomato, spices'], calories: 320, protein_g: 22 },
      ]},
      { day: 2, total_calories: 1920, meals: [
        { time: '6:30 AM', type: 'early_morning', name: 'Protein Shake', items: ['Whey protein powder (30g)', 'Water (250ml)', '1 small apple'], calories: 190, protein_g: 25 },
        { time: '8:30 AM', type: 'breakfast', name: 'Vegetable Upma', items: ['Semolina (suji) - 3/4 cup', 'Mixed vegetables', 'Mustard seeds', 'Curry leaves'], calories: 300, protein_g: 9 },
        { time: '11:00 AM', type: 'mid_morning_snack', name: 'Sprouts Chaat', items: ['Mixed sprouts - 1 cup', 'Onion, tomato, cucumber', 'Lemon juice', 'Black pepper'], calories: 140, protein_g: 8 },
        { time: '1:30 PM', type: 'lunch', name: 'Rajma with Brown Rice', items: ['Rajma (kidney beans) - 1 cup cooked', 'Brown rice - 1/2 cup', 'Green salad', '1 tsp ghee'], calories: 420, protein_g: 16 },
        { time: '5:00 PM', type: 'evening_snack', name: 'Protein Shake', items: ['Whey protein powder (30g)', 'Buttermilk (200ml)', 'Roasted cumin powder'], calories: 200, protein_g: 28 },
        { time: '8:00 PM', type: 'dinner', name: 'Egg Bhurji with Roti', items: ['2 whole eggs + 2 egg whites', 'Onion, tomato, capsicum', 'Whole wheat roti - 1'], calories: 280, protein_g: 20 },
      ]},
    ],
    foods_to_eat: ['Green leafy vegetables', 'Lean proteins like paneer, tofu, eggs', 'Whole grains like quinoa, brown rice', 'Legumes and lentils', 'Seasonal fruits'],
    foods_to_avoid: ['Refined sugar and sweets', 'Deep-fried foods', 'White rice and refined flour', 'Processed snacks', 'Sugary beverages'],
    hydration_tips: ['Drink 3-4 liters of water daily', 'Start day with warm water and lemon', 'Have buttermilk or coconut water post-workout'],
    ayurvedic_tips: ['Eat largest meal at lunch', 'Include warming spices like ginger and turmeric', 'Practice mindful eating'],
    exercise_recommendations: ['30 minutes brisk walking daily', 'Bodyweight exercises 3 times per week', 'Yoga or stretching 3-4 times per week'],
    grocery_list: { vegetables: ['Spinach', 'Cauliflower', 'Cucumber', 'Tomatoes', 'Onions', 'Bell peppers'], fruits: ['Banana', 'Apple', 'Guava'], grains: ['Brown rice', 'Quinoa', 'Whole wheat flour', 'Oats'], proteins: ['Whey protein', 'Paneer', 'Eggs', 'Tofu', 'Moong dal', 'Rajma'], dairy: ['Low-fat milk', 'Curd', 'Buttermilk'], spices: ['Turmeric', 'Cumin', 'Cinnamon', 'Black pepper'] }
  }, { model: 'test-mock', cached: false, generated_at: new Date().toISOString() });
});

module.exports = router;
