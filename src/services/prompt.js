function buildDietPrompt(profile) {
  const { weight, height, age, gender, diet, activity, goal, notes, proteinPowder, tdee, bmi, bmiCategory, planDays = 7 } = profile;

  return `You are an expert Indian nutritionist. Create a personalised Indian weight-loss diet plan.

**Profile:**
- Gender: ${gender} | Age: ${age} | Weight: ${weight}kg | Height: ${height}cm
- BMI: ${bmi} (${bmiCategory}) | TDEE: ${tdee} kcal
- Diet: ${diet} | Activity: ${activity} | Goal: ${goal}
- Notes: ${notes || 'None'}
- Protein powder: ${proteinPowder ? 'Yes — include 2 shakes/day' : 'No'}
- Plan duration: ${planDays} days

**Return a JSON object** with this exact structure (no markdown, pure JSON):
{
  "summary": {
    "target_calories": <number>,
    "protein_g": <number>,
    "carbs_g": <number>,
    "fat_g": <number>,
    "fiber_g": <number>,
    "weekly_loss_kg": <number>
  },
  "days": [
    {
      "day": 1,
      "meals": [
        { "time": "7:00 AM", "type": "breakfast", "name": "...", "items": ["..."], "calories": <number>, "protein_g": <number> }
      ],
      "total_calories": <number>
    }
  ],
  "foods_to_eat": ["..."],
  "foods_to_avoid": ["..."],
  "hydration_tips": ["..."],
  "ayurvedic_tips": ["..."],
  "exercise_recommendations": ["..."],
  "grocery_list": {
    "vegetables": ["..."],
    "fruits": ["..."],
    "grains": ["..."],
    "proteins": ["..."],
    "dairy": ["..."],
    "spices": ["..."],
    "others": ["..."]
  }
}

Rules:
- All ${planDays} days, 6 meals each (early_morning, breakfast, mid_morning_snack, lunch, evening_snack, dinner)
- Use Indian food names with English in brackets
- Return ONLY valid JSON, no explanation text before or after`;
}

module.exports = { buildDietPrompt };
