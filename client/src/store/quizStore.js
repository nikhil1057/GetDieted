import { create } from 'zustand'

const ACTIVITY_MULT = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, athlete: 1.9 }
const PACE_DEFICIT = { slow: 250, balanced: 500, aggressive: 750 }

function calcBmi(weight, height) {
  return +(weight / ((height / 100) ** 2)).toFixed(1)
}
function calcBmiCategory(bmi) {
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Normal'
  if (bmi < 30) return 'Overweight'
  return 'Obese'
}
function calcBmr(weight, height, age, gender) {
  const base = 10 * weight + 6.25 * height - 5 * age
  return Math.round(gender === 'female' ? base - 161 : base + 5)
}
function calcTdee(weight, height, age, gender, activity) {
  return Math.round(calcBmr(weight, height, age, gender) * (ACTIVITY_MULT[activity] || 1.55))
}
function calcCalorieTarget(tdee, pace) {
  return Math.round(tdee - (PACE_DEFICIT[pace] || 500))
}
function calcGoalDate(weight, pace) {
  const targetWeight = weight * 0.9
  const kgToLose = weight - targetWeight
  const weeklyLoss = (PACE_DEFICIT[pace] || 500) * 7 / 7700
  const weeks = Math.ceil(kgToLose / weeklyLoss)
  const date = new Date()
  date.setDate(date.getDate() + weeks * 7)
  return date
}

export const useQuizStore = create((set, get) => ({
  step: 0,
  goal: '',
  motivation: '',
  gender: '',
  weight: 70,
  height: 170,
  age: 28,
  activity: '',
  diet: '',
  pace: '',
  restrictions: [],
  proteinPowder: false,
  planDays: 7,
  plan: null,
  loading: false,

  setField: (key, val) => set({ [key]: val }),
  nextStep: () => set(s => ({ step: s.step + 1 })),
  prevStep: () => set(s => ({ step: Math.max(0, s.step - 1) })),
  goToStep: (n) => set({ step: n }),
  toggleRestriction: (r) => set(s => ({
    restrictions: s.restrictions.includes(r)
      ? s.restrictions.filter(x => x !== r)
      : [...s.restrictions, r]
  })),

  generatePlan: async () => {
    const s = get()
    set({ loading: true })
    try {
      const tdee = calcTdee(s.weight, s.height, s.age, s.gender, s.activity)
      const res = await fetch('/api/v1/diet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weight: s.weight, height: s.height, age: s.age,
          gender: s.gender === 'female' ? 'Female' : s.gender === 'male' ? 'Male' : 'Other',
          diet: s.diet, activity: s.activity,
          goal: s.pace === 'slow' ? 'Gradual (0.25 kg/week)' : s.pace === 'aggressive' ? 'Aggressive (1 kg/week)' : 'Moderate (0.5 kg/week)',
          notes: s.restrictions.join(', '),
          proteinPowder: s.proteinPowder,
          planDays: s.planDays,
          tdee,
        })
      })
      const data = await res.json()
      if (data.status === 'success') {
        set({ plan: data.data, loading: false })
      } else {
        throw new Error(data.message)
      }
    } catch (e) {
      set({ loading: false })
      throw e
    }
  },

  // Test mode - uses mock data, no Claude call
  generateTestPlan: async () => {
    set({ loading: true })
    try {
      const res = await fetch('/api/v1/diet/test', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
      const data = await res.json()
      if (data.status === 'success') {
        set({ plan: data.data, loading: false })
      } else {
        throw new Error(data.message)
      }
    } catch (e) {
      set({ loading: false })
      throw e
    }
  }
}))

// Derived selectors — use these in components
export function useDerived() {
  const { weight, height, age, gender, activity, pace } = useQuizStore()
  const bmi = calcBmi(weight, height)
  const bmiCategory = calcBmiCategory(bmi)
  const tdee = calcTdee(weight, height, age, gender, activity)
  const calorieTarget = calcCalorieTarget(tdee, pace)
  const goalDate = calcGoalDate(weight, pace)
  return { bmi, bmiCategory, tdee, calorieTarget, goalDate }
}
