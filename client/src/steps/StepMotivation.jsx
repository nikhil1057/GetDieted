import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { SparkIllustration } from '../components/Illustrations'
import { Sparkles, HeartPulse, PartyPopper, Zap, Users, RefreshCw } from 'lucide-react'

const motivations = [
  { id: 'confidence', Icon: Sparkles, label: 'Feel confident in my body' },
  { id: 'health', Icon: HeartPulse, label: 'Health condition / doctor advised' },
  { id: 'event', Icon: PartyPopper, label: 'Upcoming event or occasion' },
  { id: 'energy', Icon: Zap, label: 'More energy & better sleep' },
  { id: 'family', Icon: Users, label: 'Be healthier for my family' },
  { id: 'habit', Icon: RefreshCw, label: 'Break unhealthy eating habits' },
]

export default function StepMotivation() {
  const { motivation, setField, nextStep } = useQuizStore()

  const select = (id) => {
    setField('motivation', id)
    setTimeout(nextStep, 300)
  }

  return (
    <div className="text-center">
      <SparkIllustration className="mx-auto mb-6" />
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">What's driving you?</h2>
      <p className="text-text2 mb-8">This helps us keep you motivated along the way</p>

      <div className="flex flex-col gap-2.5">
        {motivations.map((m, i) => (
          <motion.button
            key={m.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 + i * 0.06 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => select(m.id)}
            className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
              motivation === m.id
                ? 'border-primary bg-primary-light'
                : 'border-border bg-surface hover:border-text3'
            }`}
          >
            <m.Icon size={20} className={motivation === m.id ? 'text-primary' : 'text-text3'} />
            <span className="font-medium text-sm">{m.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
