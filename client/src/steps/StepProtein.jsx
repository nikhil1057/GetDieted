import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { FlaskConical, Wheat } from 'lucide-react'

export default function StepProtein() {
  const { proteinPowder, setField, nextStep } = useQuizStore()

  const select = (val) => {
    setField('proteinPowder', val)
    setTimeout(nextStep, 400)
  }

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-surface border border-border flex items-center justify-center"
      >
        <FlaskConical size={36} className="text-accent" />
      </motion.div>
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">Do you use protein powder?</h2>
      <p className="text-text2 mb-8">We'll include shakes in your plan if you do</p>

      <div className="flex flex-col gap-3">
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => select(true)}
          className={`flex items-center gap-4 p-5 rounded-xl border text-left transition-all ${
            proteinPowder === true
              ? 'border-primary bg-primary-light'
              : 'border-border bg-surface hover:border-text3'
          }`}
        >
          <FlaskConical size={22} className={proteinPowder === true ? 'text-primary' : 'text-text3'} />
          <div>
            <span className="font-semibold block">Yes, I have protein powder</span>
            <span className="text-xs text-text3">Include 2 shakes/day in my plan</span>
          </div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => select(false)}
          className={`flex items-center gap-4 p-5 rounded-xl border text-left transition-all ${
            proteinPowder === false
              ? 'border-primary bg-primary-light'
              : 'border-border bg-surface hover:border-text3'
          }`}
        >
          <Wheat size={22} className={proteinPowder === false ? 'text-primary' : 'text-text3'} />
          <div>
            <span className="font-semibold block">No, whole foods only</span>
            <span className="text-xs text-text3">Get protein from dal, paneer, eggs, etc.</span>
          </div>
        </motion.button>
      </div>
    </div>
  )
}
