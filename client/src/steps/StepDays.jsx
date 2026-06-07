import { motion } from 'framer-motion'
import { useQuizStore, useDerived } from '../store/quizStore'
import { CalendarDays } from 'lucide-react'

export default function StepDays() {
  const { planDays, setField, nextStep } = useQuizStore()
  const { calorieTarget } = useDerived()

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-surface border border-border flex items-center justify-center"
      >
        <CalendarDays size={36} className="text-accent" />
      </motion.div>

      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">How many days?</h2>
      <p className="text-text2 mb-8">Choose the length of your meal plan</p>

      {/* Day selector */}
      <div className="flex justify-center gap-2 mb-8">
        {[1, 2, 3, 4, 5, 6, 7].map((d) => (
          <motion.button
            key={d}
            whileTap={{ scale: 0.85 }}
            onClick={() => setField('planDays', d)}
            className={`w-11 h-11 rounded-full font-semibold text-sm transition-all ${
              planDays === d
                ? 'bg-primary text-white shadow-[0_0_16px_rgba(91,76,219,0.35)]'
                : d <= planDays
                ? 'bg-primary/15 text-primary border border-primary/30'
                : 'bg-surface border border-border text-text3 hover:border-text3'
            }`}
          >
            {d}
          </motion.button>
        ))}
      </div>

      {/* Visual feedback */}
      <motion.div
        key={planDays}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-xl bg-surface border border-border mb-8"
      >
        <div className="text-sm text-text2">
          {planDays === 1 && "Quick start — perfect for trying it out"}
          {planDays === 2 && "A short test run to see how it feels"}
          {planDays === 3 && "Great for a weekday reset"}
          {planDays >= 4 && planDays <= 5 && "Solid commitment — you'll see real results"}
          {planDays === 6 && "Almost a full week — serious dedication"}
          {planDays === 7 && "Full week plan — the gold standard for weight loss"}
        </div>
        <div className="text-xs text-text3 mt-2">
          {planDays * 6} meals · ~{calorieTarget * planDays} total kcal
        </div>
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={nextStep}
        className="w-full py-4 bg-accent text-white font-semibold rounded-xl hover:shadow-[0_4px_20px_rgba(45,139,78,0.3)] transition"
      >
        Generate {planDays}-Day Plan →
      </motion.button>
    </div>
  )
}
