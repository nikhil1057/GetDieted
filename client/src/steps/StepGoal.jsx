import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { TargetIllustration } from '../components/Illustrations'
import { Flame, Heart, Dumbbell, Salad } from 'lucide-react'

const goals = [
  { id: 'lose_weight', Icon: Flame, label: 'Lose Weight', sub: 'Burn fat, feel lighter' },
  { id: 'get_healthy', Icon: Heart, label: 'Get Healthier', sub: 'Better energy & immunity' },
  { id: 'build_muscle', Icon: Dumbbell, label: 'Build Muscle', sub: 'Lean gains, more protein' },
  { id: 'eat_better', Icon: Salad, label: 'Eat Better', sub: 'Clean, balanced meals' },
]

export default function StepGoal() {
  const { goal, setField, nextStep } = useQuizStore()

  const select = (id) => {
    setField('goal', id)
    setTimeout(nextStep, 300)
  }

  return (
    <div className="text-center">
      <TargetIllustration className="mx-auto mb-6" />
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">What's your goal?</h2>
      <p className="text-text2 mb-8">Let's start with what matters most to you</p>

      <div className="grid grid-cols-2 gap-3">
        {goals.map((g, i) => (
          <motion.button
            key={g.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => select(g.id)}
            className={`p-5 rounded-2xl border text-left transition-all ${
              goal === g.id
                ? 'border-primary bg-primary-light shadow-[0_0_20px_rgba(91,76,219,0.12)]'
                : 'border-border bg-surface hover:border-text3'
            }`}
          >
            <motion.div
              className="mb-2"
              animate={goal === g.id ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <g.Icon size={28} className={goal === g.id ? 'text-primary' : 'text-text2'} />
            </motion.div>
            <span className="font-semibold text-sm block">{g.label}</span>
            <span className="text-xs text-text3">{g.sub}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
