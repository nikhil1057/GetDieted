import { motion } from 'framer-motion'
import { useQuizStore, useDerived } from '../store/quizStore'
import { ArrowRight } from 'lucide-react'

export default function StepSummary() {
  const { weight, height, age, gender, diet, pace, activity, restrictions, proteinPowder, planDays, nextStep } = useQuizStore()
  const { bmi, bmiCategory, tdee, calorieTarget, goalDate } = useDerived()

  const targetWeight = Math.round(weight * 0.9)
  const dateStr = goalDate.toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })
  const deficit = tdee - calorieTarget
  const weeklyLoss = pace === 'slow' ? '0.25' : pace === 'aggressive' ? '1.0' : '0.5'

  const rows = [
    { label: 'Gender', value: gender },
    { label: 'Age', value: `${age} years` },
    { label: 'Weight', value: `${weight} kg` },
    { label: 'Height', value: `${height} cm` },
    { label: 'Diet', value: diet },
    { label: 'Activity', value: activity },
    ...(restrictions.length ? [{ label: 'Restrictions', value: restrictions.join(', ') }] : []),
    ...(proteinPowder ? [{ label: 'Protein Powder', value: 'Yes (2 shakes/day)' }] : []),
  ]

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="font-[family-name:var(--font-display)] text-3xl mb-1 text-center">Here's your profile</h2>
        <p className="text-text3 text-sm text-center mb-6">Review before we generate your plan</p>
      </motion.div>

      {/* Computed values - hero cards */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-3 mb-5"
      >
        <div className="p-4 rounded-xl bg-accent-light border border-accent/20 text-center">
          <div className="text-2xl font-[family-name:var(--font-display)] text-accent font-bold">{calorieTarget}</div>
          <div className="text-[11px] text-text3 mt-1">kcal/day target</div>
        </div>
        <div className="p-4 rounded-xl bg-teal-light border border-teal/20 text-center">
          <div className="text-2xl font-[family-name:var(--font-display)] text-teal font-bold">{targetWeight} kg</div>
          <div className="text-[11px] text-text3 mt-1">goal weight</div>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border text-center">
          <div className="text-2xl font-[family-name:var(--font-display)]">{bmi}</div>
          <div className="text-[11px] text-text3 mt-1">BMI ({bmiCategory})</div>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border text-center">
          <div className="text-2xl font-[family-name:var(--font-display)]">{tdee}</div>
          <div className="text-[11px] text-text3 mt-1">kcal burnt/day</div>
        </div>
      </motion.div>

      {/* Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-4 rounded-xl bg-surface border border-border mb-5"
      >
        <div className="flex justify-between text-sm mb-2">
          <span className="text-text3">Daily burn</span>
          <span>{tdee} kcal</span>
        </div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-text3">Deficit</span>
          <span className="text-amber">-{deficit} kcal</span>
        </div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-text3">Daily intake</span>
          <span className="font-semibold">{calorieTarget} kcal</span>
        </div>
        <div className="h-px bg-border my-2" />
        <div className="flex justify-between text-sm">
          <span className="text-text3">Weekly loss</span>
          <span className="text-teal font-medium">~{weeklyLoss} kg/week</span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span className="text-text3">Reach goal by</span>
          <span className="font-medium">{dateStr}</span>
        </div>
      </motion.div>

      {/* Profile details */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-xl bg-surface border border-border mb-6"
      >
        {rows.map((r, i) => (
          <div key={i} className={`flex justify-between text-sm py-1.5 ${i < rows.length - 1 ? 'border-b border-border' : ''}`}>
            <span className="text-text3">{r.label}</span>
            <span className="text-right max-w-[60%] truncate">{r.value}</span>
          </div>
        ))}
        <div className="flex justify-between text-sm pt-1.5">
          <span className="text-text3">Plan length</span>
          <span className="font-medium text-accent">{planDays} days</span>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileTap={{ scale: 0.95 }}
        onClick={nextStep}
        className="w-full py-4 bg-accent text-white font-semibold rounded-xl hover:shadow-[0_4px_20px_rgba(45,139,78,0.3)] transition flex items-center justify-center gap-2"
      >
        Generate My Plan <ArrowRight size={18} />
      </motion.button>
    </div>
  )
}
