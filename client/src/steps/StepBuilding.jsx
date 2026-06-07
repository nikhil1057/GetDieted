import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore, useDerived } from '../store/quizStore'
import { Dna, Flame, UtensilsCrossed, Scale, ShoppingCart, Sparkles, Check, TrendingDown, Leaf, Heart, Clock, Apple } from 'lucide-react'

const stages = [
  { Icon: Dna, title: 'Analyzing your metabolism' },
  { Icon: TrendingDown, title: 'Computing calorie deficit' },
  { Icon: Scale, title: 'Evaluating your BMI' },
  { Icon: UtensilsCrossed, title: 'Selecting Indian recipes' },
  { Icon: Leaf, title: 'Matching your diet preference' },
  { Icon: ShoppingCart, title: 'Building grocery list' },
  { Icon: Heart, title: 'Adding Ayurvedic tips' },
  { Icon: Apple, title: 'Balancing micronutrients' },
  { Icon: Clock, title: 'Scheduling 6 meals per day' },
  { Icon: Sparkles, title: 'Personalizing your plan' },
  { Icon: Flame, title: 'Almost there...' },
]

export default function StepBuilding({ navigate }) {
  const [currentStage, setCurrentStage] = useState(0)
  const [completed, setCompleted] = useState([])
  const [error, setError] = useState(null)
  const [apiDone, setApiDone] = useState(false)
  const generatePlan = useQuizStore(s => s.generatePlan)
  const plan = useQuizStore(s => s.plan)
  const { weight, motivation, gender, diet, planDays, age, restrictions } = useQuizStore()
  const { bmi, bmiCategory, tdee, calorieTarget, goalDate } = useDerived()
  const hasStarted = useRef(false)

  useEffect(() => {
    if (hasStarted.current) return
    hasStarted.current = true
    generatePlan().then(() => setApiDone(true)).catch(e => setError(e.message))
  }, [])

  // Loop through stages continuously until API responds
  useEffect(() => {
    if (apiDone) return
    const interval = setInterval(() => {
      setCurrentStage(prev => {
        const next = (prev + 1) % stages.length
        setCompleted(c => {
          if (!c.includes(prev)) return [...c, prev]
          return c
        })
        return next
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [apiDone])

  // Navigate when API done
  useEffect(() => {
    if (plan) setTimeout(() => navigate('/plan'), 500)
  }, [plan])

  const progress = apiDone ? 100 : Math.min(95, (completed.length / stages.length) * 100)

  const motivationText = {
    confidence: "Building a plan that'll make you feel incredible",
    health: "Crafting a plan for your health journey",
    event: "Getting you ready to look your best",
    energy: "Designing meals for maximum energy",
    family: "Creating a plan your family will be proud of",
    habit: "Building new habits, one meal at a time",
  }

  if (error) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center">
          <Flame size={28} className="text-accent" />
        </div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-2">Something went wrong</h2>
        <p className="text-text2 text-sm mb-6">{error}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-accent text-white rounded-xl font-medium">
          Try Again
        </button>
      </div>
    )
  }

  const CurrentIcon = stages[currentStage]?.Icon || Sparkles

  return (
    <div className="text-center">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-primary font-medium mb-6">
        {motivationText[motivation] || "Your transformation begins"}
      </motion.p>

      {/* Animated icon with pulsing ring */}
      <div className="relative w-28 h-28 mx-auto mb-6">
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-primary/15"
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage}
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.7, rotate: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-primary-light border border-primary/20 flex items-center justify-center">
              <CurrentIcon size={36} className="text-primary" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Current stage text */}
      <AnimatePresence mode="wait">
        <motion.h3
          key={currentStage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="font-semibold text-lg mb-1"
        >
          {stages[currentStage]?.title}
        </motion.h3>
      </AnimatePresence>
      <p className="text-sm text-text3 mb-6">This may take 15-30 seconds</p>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-surface2 rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-teal rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>

      {/* Completed list (show last 4) */}
      <div className="flex flex-col gap-1.5 mb-6">
        {completed.slice(-4).map((idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-surface text-left"
          >
            <div className="w-5 h-5 rounded-full bg-teal-light flex items-center justify-center flex-shrink-0">
              <Check size={12} className="text-teal" />
            </div>
            <span className="text-xs text-text3">{stages[idx]?.title}</span>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-3 gap-2"
      >
        <div className="p-3 rounded-xl bg-surface border border-border">
          <div className="text-lg font-[family-name:var(--font-display)] text-accent">{calorieTarget}</div>
          <div className="text-[10px] text-text3">kcal/day</div>
        </div>
        <div className="p-3 rounded-xl bg-surface border border-border">
          <div className="text-lg font-[family-name:var(--font-display)] text-teal">{Math.round(weight * 0.9)}kg</div>
          <div className="text-[10px] text-text3">target</div>
        </div>
        <div className="p-3 rounded-xl bg-surface border border-border">
          <div className="text-lg font-[family-name:var(--font-display)] text-primary">{planDays}d</div>
          <div className="text-[10px] text-text3">plan</div>
        </div>
      </motion.div>
    </div>
  )
}
