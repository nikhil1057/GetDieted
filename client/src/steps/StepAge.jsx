import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { Calendar } from 'lucide-react'

export default function StepAge() {
  const { age, setField, nextStep } = useQuizStore()

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-surface border border-border flex items-center justify-center"
      >
        <Calendar size={36} className="text-accent" />
      </motion.div>
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">How old are you?</h2>
      <p className="text-text2 mb-8">Your metabolism changes with age — we'll account for that</p>

      <div className="mb-6">
        <div className="text-6xl font-[family-name:var(--font-display)] mb-4">{age}</div>
        <input
          type="range" min="14" max="80" value={age}
          onChange={e => setField('age', +e.target.value)}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-text3 mt-1">
          <span>14</span><span>80</span>
        </div>
      </div>

      {/* Fun fact based on age */}
      <motion.div
        key={age > 30 ? 'over30' : 'under30'}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-3 rounded-lg bg-surface border border-border text-xs text-text2 mb-6"
      >
        💡 {age < 25
          ? "Your metabolism is at its peak! Great time to build healthy habits."
          : age < 35
          ? "Your body is still highly responsive to diet changes. Perfect timing!"
          : age < 50
          ? "After 30, metabolism slows ~2% per decade. We'll optimize your plan for this."
          : "Nutrition becomes even more important now. We'll focus on nutrient-dense Indian foods."
        }
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={nextStep}
        className="w-full py-4 bg-accent text-white font-semibold rounded-xl hover:shadow-[0_4px_20px_rgba(45,139,78,0.3)] transition"
      >
        Continue →
      </motion.button>
    </div>
  )
}
