import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { BodyIllustration } from '../components/Illustrations'

const genders = [
  { id: 'male', label: 'Male' },
  { id: 'female', label: 'Female' },
  { id: 'other', label: 'Other' },
]

export default function StepGender() {
  const { gender, setField, nextStep } = useQuizStore()

  const select = (id) => {
    setField('gender', id)
    setTimeout(nextStep, 300)
  }

  return (
    <div className="text-center">
      <BodyIllustration className="mx-auto mb-6" />
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">How do you identify?</h2>
      <p className="text-text2 mb-8">This helps us calculate your metabolism accurately</p>

      <div className="flex gap-3 justify-center">
        {genders.map((g, i) => (
          <motion.button
            key={g.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => select(g.id)}
            className={`flex-1 max-w-[130px] p-6 rounded-2xl border text-center transition-all ${
              gender === g.id
                ? 'border-primary bg-primary-light shadow-[0_0_20px_rgba(91,76,219,0.12)]'
                : 'border-border bg-surface hover:border-text3'
            }`}
          >
            {/* Animated circle indicator */}
            <motion.div
              className={`w-10 h-10 mx-auto mb-3 rounded-full border-2 flex items-center justify-center ${
                gender === g.id ? 'border-accent bg-accent/20' : 'border-border'
              }`}
              animate={gender === g.id ? { scale: [1, 1.15, 1] } : {}}
            >
              {gender === g.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-4 h-4 rounded-full bg-accent"
                />
              )}
            </motion.div>
            <span className="font-medium text-sm">{g.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
