import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useQuizStore, useDerived } from '../store/quizStore'
import { RotateCcw, Printer, Copy, Check } from 'lucide-react'

export default function Plan() {
  const plan = useQuizStore(s => s.plan)
  const { weight, planDays } = useQuizStore()
  const { calorieTarget, goalDate, bmi, bmiCategory, tdee } = useDerived()
  const [tab, setTab] = useState('meals')
  const [copied, setCopied] = useState(false)

  if (!plan) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-2xl mb-4">No plan generated yet</h2>
        <Link to="/quiz" className="px-6 py-3 bg-accent text-white rounded-xl font-medium">Start Quiz →</Link>
      </div>
    )
  }

  // Bulletproof normalization - handle all edge cases
  let p = plan
  // If plan is somehow a string, parse it
  if (typeof p === 'string') {
    try { p = JSON.parse(p) } catch { p = { raw_markdown: p } }
  }
  // If plan has raw_markdown but no days, try to extract JSON from it
  if (!p.days && p.raw_markdown) {
    try {
      let str = p.raw_markdown.trim().replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?\s*```\s*$/i, '')
      const start = str.indexOf('{')
      const end = str.lastIndexOf('}')
      if (start !== -1 && end > start) {
        const parsed = JSON.parse(str.slice(start, end + 1))
        p = { ...p, ...parsed }
      }
    } catch {}
  }
  const normalizedPlan = p

  const targetWeight = Math.round(weight * 0.9)
  const dateStr = goalDate.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
  const summary = normalizedPlan.summary || {}

  const handleCopy = async () => {
    const el = document.getElementById('plan-content')
    if (el) { await navigator.clipboard.writeText(el.innerText); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  }

  return (
    <div className="min-h-dvh bg-bg">
      {/* Top bar */}
      <div className="sticky top-0 z-40 bg-bg/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-xl">Your {planDays}-Day Plan</h1>
            <p className="text-xs text-text3">BMI {bmi} ({bmiCategory}) · {calorieTarget} kcal/day</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleCopy} className="p-2 rounded-lg border border-border hover:bg-surface transition">
              {copied ? <Check size={16} className="text-teal" /> : <Copy size={16} className="text-text3" />}
            </button>
            <button onClick={() => window.print()} className="p-2 rounded-lg border border-border hover:bg-surface transition">
              <Printer size={16} className="text-text3" />
            </button>
            <Link to="/quiz" className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-primary/30 text-primary text-xs font-medium hover:bg-primary-light transition">
              <RotateCcw size={14} /> Redo
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6" id="plan-content">
        {/* Macros bar - prominent */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8"
        >
          <MacroCard label="Calories" value={`${summary.target_calories || calorieTarget}`} unit="kcal" color="text-accent" />
          <MacroCard label="Protein" value={`${summary.protein_g || '—'}`} unit="g" color="text-purple" />
          <MacroCard label="Carbs" value={`${summary.carbs_g || '—'}`} unit="g" color="text-amber" />
          <MacroCard label="Fat" value={`${summary.fat_g || '—'}`} unit="g" color="text-blue" />
          <MacroCard label="Weekly Loss" value={`${summary.weekly_loss_kg || '0.5'}`} unit="kg" color="text-teal" accent />
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-surface rounded-xl p-1 max-w-md">
          {[
            { id: 'meals', label: 'Meal Plan' },
            { id: 'grocery', label: 'Grocery List' },
            { id: 'tips', label: 'Tips & Info' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition ${
                tab === t.id ? 'bg-accent/15 text-primary' : 'text-text3 hover:text-text2'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {tab === 'meals' && <MealsTab plan={normalizedPlan} />}
        {tab === 'grocery' && <GroceryTab plan={normalizedPlan} />}
        {tab === 'tips' && <TipsTab plan={normalizedPlan} />}
      </div>
    </div>
  )
}

function MacroCard({ label, value, unit, color, accent }) {
  return (
    <div className={`p-4 rounded-xl border ${accent ? 'bg-teal-light border-teal/20' : 'bg-surface border-border shadow-sm'}`}>
      <div className={`text-2xl font-[family-name:var(--font-display)] ${color}`}>
        {value}<span className="text-sm text-text3 ml-1">{unit}</span>
      </div>
      <div className="text-xs text-text3 mt-1">{label}</div>
    </div>
  )
}

function MealsTab({ plan }) {
  const [openDay, setOpenDay] = useState(0)
  const days = plan.days

  if (!days?.length) return <p className="text-center text-text3 py-10">No meal plan data available. Try regenerating.</p>

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {days.map((day, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          className="rounded-xl border border-border overflow-hidden bg-surface"
        >
          <button
            onClick={() => setOpenDay(openDay === i ? -1 : i)}
            className="w-full flex items-center justify-between p-4 hover:bg-surface2 transition"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-light text-primary text-sm font-bold flex items-center justify-center">{day.day}</span>
              <span className="font-medium">Day {day.day}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-text3 bg-surface2 px-2 py-1 rounded">{day.total_calories} kcal</span>
              <svg className={`w-4 h-4 text-text3 transition-transform ${openDay === i ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
          </button>
          {openDay === i && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-border">
              {day.meals?.map((meal, j) => (
                <div key={j} className="px-4 py-3 border-b border-border last:border-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-primary bg-primary-light px-2 py-0.5 rounded">
                        {meal.time || meal.type}
                      </span>
                      <span className="font-semibold text-sm">{meal.name}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {meal.protein_g && <span className="text-[10px] font-medium text-purple bg-purple/10 px-1.5 py-0.5 rounded">{meal.protein_g}g P</span>}
                      <span className="text-xs font-semibold text-text2">{meal.calories} cal</span>
                    </div>
                  </div>
                  <p className="text-sm text-text2 leading-relaxed">
                    {meal.items?.join(' · ')}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  )
}

function GroceryTab({ plan }) {
  const [checked, setChecked] = useState({})
  if (!plan.grocery_list) return <p className="text-center text-text3 py-10">No grocery list available</p>

  const icons = { vegetables: '🥬', fruits: '🍎', grains: '🌾', proteins: '🥩', dairy: '🥛', spices: '🫙', others: '📦' }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Object.entries(plan.grocery_list).map(([cat, items]) => {
        if (!items?.length) return null
        return (
          <div key={cat} className="p-4 rounded-xl bg-surface border border-border">
            <h4 className="font-medium text-sm mb-3 pb-2 border-b border-border">
              {icons[cat] || '📋'} {cat.charAt(0).toUpperCase() + cat.slice(1)}
              <span className="text-text3 font-normal ml-2">({items.length})</span>
            </h4>
            <ul className="space-y-2">
              {items.map((item, i) => {
                const key = `${cat}-${i}`
                return (
                  <li key={i} className="flex items-center gap-2.5">
                    <input
                      type="checkbox" checked={checked[key] || false}
                      onChange={() => setChecked(p => ({ ...p, [key]: !p[key] }))}
                      className="accent-accent w-4 h-4 rounded"
                    />
                    <span className={`text-sm ${checked[key] ? 'line-through text-text3' : 'text-text2'}`}>{item}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

function TipsTab({ plan }) {
  const sections = [
    { key: 'foods_to_eat', title: 'Foods to Eat Freely' },
    { key: 'foods_to_avoid', title: 'Foods to Avoid' },
    { key: 'hydration_tips', title: 'Hydration & Lifestyle' },
    { key: 'ayurvedic_tips', title: 'Ayurvedic Tips' },
    { key: 'exercise_recommendations', title: 'Exercise Recommendations' },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {sections.map(({ key, title }) => {
        if (!plan[key]?.length) return null
        return (
          <div key={key} className="p-5 rounded-xl bg-surface border border-border">
            <h4 className="font-semibold text-sm mb-3">{title}</h4>
            <ul className="space-y-2">
              {plan[key].map((item, i) => (
                <li key={i} className="text-sm text-text2 leading-relaxed flex gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      <div className="p-4 rounded-xl bg-accent/5 border border-accent/10 lg:col-span-2">
        <p className="text-xs text-text3">⚠️ This plan is AI-generated and not a substitute for professional medical advice. Consult a registered dietitian for specific health conditions.</p>
      </div>
    </div>
  )
}

function FallbackText({ text }) {
  if (!text) return <p className="text-center text-text3 py-10">No plan data available</p>
  return <div className="prose prose-sm max-w-none whitespace-pre-wrap text-text2 text-sm leading-relaxed">{text}</div>
}
