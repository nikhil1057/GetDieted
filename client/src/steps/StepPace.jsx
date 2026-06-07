import { motion } from 'framer-motion'
import { useQuizStore, useDerived } from '../store/quizStore'
import { TimerIllustration } from '../components/Illustrations'
import { Turtle, Scale, Rocket } from 'lucide-react'

const paces = [
  { id: 'slow', Icon: Turtle, label: 'Slow & Steady', sub: '~0.25 kg/week', desc: 'Easiest to maintain' },
  { id: 'balanced', Icon: Scale, label: 'Balanced', sub: '~0.5 kg/week', desc: 'Recommended' },
  { id: 'aggressive', Icon: Rocket, label: 'Aggressive', sub: '~1 kg/week', desc: 'Requires discipline' },
]

export default function StepPace() {
  const { pace, setField, nextStep, weight } = useQuizStore()
  const { calorieTarget, goalDate } = useDerived()

  const select = (id) => {
    setField('pace', id)
  }

  const targetWeight = Math.round(weight * 0.9)
  const dateStr = goalDate.toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <div className="text-center">
      <TimerIllustration className="mx-auto mb-6" />
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">How fast do you want results?</h2>
      <p className="text-text2 mb-6">Pick your pace — we'll calculate everything</p>

      <div className="flex flex-col gap-3 mb-6">
        {paces.map((p, i) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => select(p.id)}
            className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
              pace === p.id
                ? 'border-primary bg-primary-light'
                : 'border-border bg-surface hover:border-text3'
            }`}
          >
            <p.Icon size={20} className={pace === p.id ? 'text-primary' : 'text-text3'} />
            <div className="flex-1">
              <span className="font-medium text-sm block">{p.label}</span>
              <span className="text-xs text-text3">{p.sub}</span>
            </div>
            {p.id === 'balanced' && (
              <span className="text-[10px] bg-teal/20 text-teal px-2 py-0.5 rounded-full font-medium">
                BEST
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {/* Live projection */}
      {pace && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-5 rounded-2xl bg-gradient-to-br from-accent/10 to-green/10 border border-accent/20"
        >
          <div className="text-xs text-text3 uppercase tracking-wider mb-2">Your projection</div>
          <div className="flex justify-around items-center">
            <div>
              <div className="text-2xl font-[family-name:var(--font-display)]">{calorieTarget}</div>
              <div className="text-xs text-text2">kcal/day</div>
            </div>
            <div className="text-2xl text-text3">→</div>
            <div>
              <div className="text-2xl font-[family-name:var(--font-display)] text-teal">{targetWeight} kg</div>
              <div className="text-xs text-text2">by {dateStr}</div>
            </div>
          </div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-primary to-teal rounded-full mt-3"
          />
        </motion.div>
      )}

      {pace && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextStep}
          className="w-full mt-6 py-4 bg-accent text-white font-semibold rounded-xl hover:shadow-[0_4px_20px_rgba(45,139,78,0.3)] transition"
        >
          Looks good — Continue →
        </motion.button>
      )}
    </div>
  )
}
