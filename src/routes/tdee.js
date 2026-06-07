const { Router } = require('express');
const { success, error, ERR } = require('../lib/response');
const { calculateTDEE, calculateBMI, ACTIVITY_MULTIPLIERS } = require('../lib/tdee');

const router = Router();

// POST /api/v1/tdee — calculate TDEE and BMI (no auth required, it's a utility)
router.post('/', (req, res) => {
  const { weight, height, age, gender, activity } = req.body;

  if (!weight || !height || !age || !gender || !activity) {
    return error(res, ERR.VALIDATION, 'Required: weight, height, age, gender, activity');
  }

  if (!ACTIVITY_MULTIPLIERS[activity]) {
    return error(res, ERR.VALIDATION, `Invalid activity. Use: ${Object.keys(ACTIVITY_MULTIPLIERS).join(', ')}`);
  }

  const tdee = calculateTDEE(+weight, +height, +age, gender, activity);
  const { bmi, category } = calculateBMI(+weight, +height);

  return success(res, { tdee, bmi, bmi_category: category, deficit_500: tdee - 500, deficit_750: tdee - 750 });
});

module.exports = router;
