import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import StepGoal from '../steps/StepGoal'
import StepMotivation from '../steps/StepMotivation'
import StepGender from '../steps/StepGender'
import StepBody from '../steps/StepBody'
import StepAge from '../steps/StepAge'
import StepActivity from '../steps/StepActivity'
import StepDiet from '../steps/StepDiet'
import StepPace from '../steps/StepPace'
import StepRestrictions from '../steps/StepRestrictions'
import StepProtein from '../steps/StepProtein'
import StepDays from '../steps/StepDays'
import StepSummary from '../steps/StepSummary'
import StepBuilding from '../steps/StepBuilding'

const STEPS = [
  StepGoal, StepMotivation, StepGender, StepBody, StepAge,
  StepActivity, StepDiet, StepPace, StepRestrictions, StepProtein, StepDays, StepSummary, StepBuilding
]

const TOTAL_STEPS = STEPS.length - 1 // exclude building screen from progress

export default function Quiz() {
  const step = useQuizStore(s => s.step)
  const prevStep = useQuizStore(s => s.prevStep)
  const navigate = useNavigate()
  const CurrentStep = STEPS[step]

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Ambient animated background */}
      <div className="quiz-ambient" />
      {/* Progress bar */}
      {step < TOTAL_STEPS && (
        <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
          <div className="max-w-md mx-auto flex items-center gap-3">
            {step > 0 && (
              <button onClick={prevStep} className="text-text3 hover:text-text transition p-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              </button>
            )}
            <div className="flex-1 h-1.5 bg-surface2 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-accent to-accent2 rounded-full"
                animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
            <span className="text-xs text-text3 font-medium tabular-nums">{step + 1}/{TOTAL_STEPS}</span>
          </div>
        </div>
      )}

      {/* Step content */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full max-w-md"
          >
            <CurrentStep navigate={navigate} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
