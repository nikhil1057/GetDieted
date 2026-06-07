import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TargetIllustration } from '../components/Illustrations'
import { ArrowRight, Sparkles, Clock, IndianRupee } from 'lucide-react'
import { useQuizStore } from '../store/quizStore'

export default function Landing() {
  const navigate = useNavigate()
  const generateTestPlan = useQuizStore(s => s.generateTestPlan)

  const handleTest = async () => {
    await generateTestPlan()
    navigate('/plan')
  }
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 py-12 text-center relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="quiz-ambient" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-lg"
      >
        <TargetIllustration className="mx-auto mb-8" />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-tight mb-4 text-text"
        >
          Your <em className="text-accent italic">personalized</em><br />Indian diet plan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-text2 text-lg mb-10 leading-relaxed"
        >
          AI-powered meal plans crafted from dal, sabzi, roti & beyond.
          Tailored to your body. Ready in 60 seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4 mb-10"
        >
          {[
            { Icon: Sparkles, label: '7-Day Plan' },
            { Icon: IndianRupee, label: 'Free Forever' },
            { Icon: Clock, label: '60 Seconds' },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border shadow-sm">
              <s.Icon size={14} className="text-accent" />
              <span className="text-xs font-medium text-text2">{s.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
        >
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-white font-semibold text-lg rounded-full hover:scale-105 hover:shadow-[0_8px_30px_rgba(45,139,78,0.25)] transition-all duration-200"
          >
            Start My Plan
            <ArrowRight size={20} />
          </Link>
          <p className="text-text3 text-xs mt-4">No account needed · Indian cuisine only</p>
          <button onClick={handleTest} className="mt-4 text-xs text-text3 underline hover:text-primary">
            [Dev] Test Plan Rendering
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
