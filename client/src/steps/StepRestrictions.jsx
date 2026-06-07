import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { ShieldIllustration } from '../components/Illustrations'

const chips = [
  { id: 'No onion-garlic', label: 'No onion-garlic' },
  { id: 'Jain', label: 'Jain' },
  { id: 'Lactose intolerant', label: 'Lactose intolerant' },
  { id: 'Gluten free', label: 'Gluten free' },
  { id: 'No nuts', label: 'No nuts' },
  { id: 'Diabetic', label: 'Diabetic' },
  { id: 'Thyroid', label: 'Thyroid' },
  { id: 'PCOS', label: 'PCOS' },
  { id: 'High BP', label: 'High BP' },
  { id: 'No seafood', label: 'No seafood' },
]

export default function StepRestrictions() {
  const { restrictions, toggleRestriction, nextStep } = useQuizStore()

  return (
    <div className="text-center">
      <ShieldIllustration className="mx-auto mb-6" />
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">Any restrictions?</h2>
      <p className="text-text2 mb-8">Select all that apply — or skip if none</p>

      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {chips.map((c, i) => (
          <motion.button
            key={c.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.02 * i }}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleRestriction(c.id)}
            className={`px-4 py-2.5 rounded-full border text-sm font-medium transition-all ${
              restrictions.includes(c.id)
                ? 'border-accent bg-accent/15 text-primary'
                : 'border-border bg-surface text-text2 hover:border-text3'
            }`}
          >
            {c.label}
          </motion.button>
        ))}
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={nextStep}
        className="w-full py-4 bg-accent text-white font-semibold rounded-xl hover:shadow-[0_4px_20px_rgba(45,139,78,0.3)] transition"
      >
        {restrictions.length ? `Continue with ${restrictions.length} restriction${restrictions.length > 1 ? 's' : ''} →` : 'No restrictions — Continue →'}
      </motion.button>
    </div>
  )
}
