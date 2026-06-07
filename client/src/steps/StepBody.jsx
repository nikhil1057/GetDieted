import { motion } from 'framer-motion'
import { useQuizStore, useDerived } from '../store/quizStore'
import { ScaleIllustration } from '../components/Illustrations'

export default function StepBody() {
  const { weight, height, setField, nextStep } = useQuizStore()
  const { bmi, bmiCategory } = useDerived()

  return (
    <div className="text-center">
      <ScaleIllustration className="mx-auto mb-6" />
      <h2 className="font-[family-name:var(--font-display)] text-3xl mb-2">Your body metrics</h2>
      <p className="text-text2 mb-8">Slide to set your weight and height</p>

      {/* Weight slider */}
      <div className="mb-8">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-sm text-text2">Weight</span>
          <span className="text-2xl font-[family-name:var(--font-display)]">
            {weight} <span className="text-sm text-text3">kg</span>
          </span>
        </div>
        <input
          type="range" min="35" max="180" value={weight}
          onChange={e => setField('weight', +e.target.value)}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-text3 mt-1">
          <span>35 kg</span><span>180 kg</span>
        </div>
      </div>

      {/* Height slider */}
      <div className="mb-8">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-sm text-text2">Height</span>
          <span className="text-2xl font-[family-name:var(--font-display)]">
            {height} <span className="text-sm text-text3">cm</span>
          </span>
        </div>
        <input
          type="range" min="120" max="220" value={height}
          onChange={e => setField('height', +e.target.value)}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-text3 mt-1">
          <span>120 cm</span><span>220 cm</span>
        </div>
      </div>

      {/* Live BMI feedback */}
      <motion.div
        key={bmi}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="p-4 rounded-xl bg-surface border border-border mb-6"
      >
        <div className="text-xs text-text3 uppercase tracking-wider mb-1">Your BMI</div>
        <div className="text-3xl font-[family-name:var(--font-display)]">
          {bmi}
          <span className={`text-sm ml-2 ${
            bmiCategory === 'Normal' ? 'text-teal' : bmiCategory === 'Overweight' ? 'text-amber' : 'text-accent'
          }`}>
            {bmiCategory}
          </span>
        </div>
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
