import { motion } from 'framer-motion'
import { useQuizStore, useDerived } from '../store/quizStore'
import { FlameIllustration } from '../components/Illustrations'
import { Armchair, Footprints, Bike, Dumbbell, Zap } from 'lucide-react'

const activities = [
  { id: 'sedentary', Icon: Armchair, label: 'Sedentary', sub: 'Desk job, little movement' },
  { id: 'light', Icon: Footprints, label: 'Lightly Active', sub: 'Walking, light chores' },
  { id: 'moderate', Icon: Bike, label: 'Moderately Active', sub: 'Gym 3-5 days/week' },
  { id: 'active', Icon: Dumbbell, label: 'Very Active', sub: 'Hard exercise 6-7 days' },
  { id: 'athlete', Icon: Zap, label: 'Athlete', sub: 'Physical job + training' },
]

export default function StepActivity() {
  const { activity, setField, nextStep } = useQuizStore()
  const { tdee } = useDerived()

  const select = (id) => {
    setField('activity', id)
  }

  return (
    <div className="text-center">
      <FlameIllustration className="mx-auto mb-6" />
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">How active are you?</h2>
      <p className="text-text2 mb-6">Be honest — this determines your calorie budget</p>

      <div className="flex flex-col gap-2.5 mb-4">
        {activities.map((a, i) => (
          <motion.button
            key={a.id}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 + i * 0.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => select(a.id)}
            className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
              activity === a.id
                ? 'border-primary bg-primary-light'
                : 'border-border bg-surface hover:border-text3'
            }`}
          >
            <a.Icon size={20} className={activity === a.id ? 'text-primary' : 'text-text3'} />
            <div>
              <span className="font-medium text-sm block">{a.label}</span>
              <span className="text-xs text-text3">{a.sub}</span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Show calculated burn if activity selected */}
      {activity && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-accent-light border border-accent/20 text-sm text-teal"
        >
          You burn approximately <strong>{tdee} kcal/day</strong>
        </motion.div>
      )}

      {activity && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextStep}
          className="w-full mt-5 py-4 bg-accent text-white font-semibold rounded-xl hover:shadow-[0_4px_20px_rgba(45,139,78,0.3)] transition"
        >
          Continue →
        </motion.button>
      )}
    </div>
  )
}
