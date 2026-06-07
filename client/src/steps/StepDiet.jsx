import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { Leaf, Drumstick, Egg, Vegan } from 'lucide-react'

const diets = [
  { id: 'Vegetarian', Icon: Leaf, label: 'Vegetarian', sub: 'Paneer, dal, sabzi, dairy' },
  { id: 'Non-Vegetarian', Icon: Drumstick, label: 'Non-Veg', sub: 'Chicken, fish, eggs, mutton' },
  { id: 'Eggetarian', Icon: Egg, label: 'Eggetarian', sub: 'Veg + eggs, no meat' },
  { id: 'Vegan', Icon: Vegan, label: 'Vegan', sub: 'No animal products at all' },
]

export default function StepDiet() {
  const { diet, setField, nextStep } = useQuizStore()

  const select = (id) => {
    setField('diet', id)
    setTimeout(nextStep, 300)
  }

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-surface border border-border flex items-center justify-center"
      >
        <Leaf size={36} className="text-accent" />
      </motion.div>
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">What do you eat?</h2>
      <p className="text-text2 mb-8">We'll craft meals from your preferred cuisine</p>

      <div className="grid grid-cols-2 gap-3">
        {diets.map((d, i) => (
          <motion.button
            key={d.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => select(d.id)}
            className={`p-5 rounded-2xl border text-center transition-all ${
              diet === d.id
                ? 'border-primary bg-primary-light shadow-[0_0_20px_rgba(91,76,219,0.12)]'
                : 'border-border bg-surface hover:border-text3'
            }`}
          >
            <motion.div
              className="mx-auto mb-2"
              animate={diet === d.id ? { scale: [1, 1.2, 1] } : {}}
            >
              <d.Icon size={28} className={diet === d.id ? 'text-primary' : 'text-text2'} />
            </motion.div>
            <span className="font-semibold text-sm block">{d.label}</span>
            <span className="text-xs text-text3">{d.sub}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
