import { motion } from 'framer-motion'

// Animated target/crosshair for Goal step
export function TargetIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      <motion.circle
        cx="40" cy="40" r="32"
        stroke="var(--color-accent)" strokeWidth="2" strokeOpacity="0.3"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <motion.circle
        cx="40" cy="40" r="22"
        stroke="var(--color-accent)" strokeWidth="2.5" strokeOpacity="0.6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      />
      <motion.circle
        cx="40" cy="40" r="12"
        stroke="var(--color-accent)" strokeWidth="3"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      />
      <motion.circle
        cx="40" cy="40" r="4"
        fill="var(--color-accent)"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.4, 1] }}
        transition={{ duration: 0.4, delay: 0.45, type: 'spring' }}
      />
      {/* Arrow hitting target */}
      <motion.path
        d="M60 20 L44 36"
        stroke="var(--color-text)" strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
      />
      <motion.path
        d="M56 18 L62 20 L60 26"
        stroke="var(--color-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      />
    </motion.svg>
  )
}

// Animated heart/spark for Motivation step
export function SparkIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      {/* Central spark */}
      <motion.path
        d="M40 20 L40 60 M20 40 L60 40 M26 26 L54 54 M54 26 L26 54"
        stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0, rotate: 0 }}
        animate={{ pathLength: 1, rotate: 360 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
      {/* Radiating dots */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <motion.circle
          key={i}
          cx={40 + Math.cos(angle * Math.PI / 180) * 28}
          cy={40 + Math.sin(angle * Math.PI / 180) * 28}
          r="2"
          fill="var(--color-accent)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.7] }}
          transition={{ delay: 0.1 * i, duration: 0.5 }}
        />
      ))}
      {/* Center glow */}
      <motion.circle
        cx="40" cy="40" r="6"
        fill="var(--color-accent)"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.3, 1] }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
      />
    </motion.svg>
  )
}

// Animated body silhouette for Gender/Body step
export function BodyIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      {/* Head */}
      <motion.circle
        cx="40" cy="22" r="10"
        stroke="var(--color-accent)" strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
      />
      {/* Body */}
      <motion.path
        d="M40 32 L40 52 M40 38 L28 48 M40 38 L52 48 M40 52 L32 68 M40 52 L48 68"
        stroke="var(--color-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      {/* Measurement lines */}
      <motion.path
        d="M22 32 L22 68"
        stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="2 3" strokeOpacity="0.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      />
      <motion.path
        d="M20 32 L24 32 M20 68 L24 68"
        stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.8 }}
      />
    </motion.svg>
  )
}

// Animated scale/balance for Diet step
export function ScaleIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      {/* Base */}
      <motion.path
        d="M30 65 L50 65"
        stroke="var(--color-text)" strokeWidth="2.5" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3 }}
      />
      {/* Pole */}
      <motion.path
        d="M40 65 L40 30"
        stroke="var(--color-text)" strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      {/* Beam */}
      <motion.path
        d="M22 35 L58 35"
        stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      />
      {/* Left plate */}
      <motion.path
        d="M22 35 L18 45 L30 45 L26 35"
        stroke="var(--color-accent)" strokeWidth="1.5" fill="var(--color-accent)" fillOpacity="0.1"
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: 'spring' }}
      />
      {/* Right plate */}
      <motion.path
        d="M54 35 L50 45 L62 45 L58 35"
        stroke="var(--color-accent)" strokeWidth="1.5" fill="var(--color-accent)" fillOpacity="0.1"
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, type: 'spring' }}
      />
    </motion.svg>
  )
}

// Animated flame for Activity step
export function FlameIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      <motion.path
        d="M40 15 C40 15 55 30 55 48 C55 58 48 65 40 65 C32 65 25 58 25 48 C25 30 40 15 40 15Z"
        stroke="var(--color-accent)" strokeWidth="2.5"
        fill="var(--color-accent)" fillOpacity="0.1"
        initial={{ pathLength: 0, scale: 0.8 }}
        animate={{ pathLength: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.path
        d="M40 35 C40 35 48 42 48 50 C48 55 44 58 40 58 C36 58 32 55 32 50 C32 42 40 35 40 35Z"
        fill="var(--color-accent)" fillOpacity="0.4"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.1, 1], opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      />
      {/* Animated flicker */}
      <motion.ellipse
        cx="40" cy="50" rx="4" ry="6"
        fill="var(--color-accent)"
        animate={{ scaleY: [1, 1.3, 0.9, 1.1, 1], y: [0, -2, 1, -1, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}

// Animated clock/timer for Pace step
export function TimerIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      <motion.circle
        cx="40" cy="42" r="26"
        stroke="var(--color-text)" strokeWidth="2" strokeOpacity="0.3"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 150 }}
      />
      <motion.circle
        cx="40" cy="42" r="26"
        stroke="var(--color-accent)" strokeWidth="2.5"
        strokeDasharray="163"
        initial={{ strokeDashoffset: 163 }}
        animate={{ strokeDashoffset: 40 }}
        transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
      />
      {/* Hour hand */}
      <motion.path
        d="M40 42 L40 28"
        stroke="var(--color-text)" strokeWidth="2.5" strokeLinecap="round"
        initial={{ rotate: 0 }}
        animate={{ rotate: 90 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ transformOrigin: '40px 42px' }}
      />
      {/* Minute hand */}
      <motion.path
        d="M40 42 L52 42"
        stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round"
        initial={{ rotate: 0 }}
        animate={{ rotate: 180 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        style={{ transformOrigin: '40px 42px' }}
      />
      {/* Center dot */}
      <motion.circle cx="40" cy="42" r="3" fill="var(--color-accent)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: 'spring' }}
      />
      {/* Top button */}
      <motion.path d="M37 14 L43 14 M40 14 L40 16" stroke="var(--color-text)" strokeWidth="2" strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      />
    </motion.svg>
  )
}

// Animated shield/check for Restrictions step
export function ShieldIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      <motion.path
        d="M40 12 L60 22 L60 42 C60 55 50 64 40 68 C30 64 20 55 20 42 L20 22 Z"
        stroke="var(--color-accent)" strokeWidth="2.5"
        fill="var(--color-accent)" fillOpacity="0.08"
        initial={{ pathLength: 0, scale: 0.8 }}
        animate={{ pathLength: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.path
        d="M30 42 L37 49 L52 34"
        stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      />
    </motion.svg>
  )
}

// Animated beaker/flask for Building step
export function BeakerIllustration({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      <motion.path
        d="M30 15 L30 35 L20 60 C18 65 22 70 28 70 L52 70 C58 70 62 65 60 60 L50 35 L50 15"
        stroke="var(--color-text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8 }}
      />
      {/* Liquid filling */}
      <motion.path
        d="M24 55 C24 55 30 50 40 52 C50 54 56 50 56 50 L54 60 C54 64 50 66 46 66 L34 66 C30 66 26 64 26 60 Z"
        fill="var(--color-accent)" fillOpacity="0.3"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{ transformOrigin: 'center bottom' }}
      />
      {/* Bubbles */}
      {[{ x: 35, delay: 0.8 }, { x: 42, delay: 1.1 }, { x: 38, delay: 1.4 }].map((b, i) => (
        <motion.circle
          key={i} cx={b.x} cy="58" r="2"
          fill="var(--color-accent)" fillOpacity="0.5"
          animate={{ y: [0, -15, -25], opacity: [0, 1, 0], scale: [0.5, 1, 0.3] }}
          transition={{ delay: b.delay, duration: 1.2, repeat: Infinity, repeatDelay: 1.5 }}
        />
      ))}
      {/* Cap */}
      <motion.path d="M28 15 L52 15" stroke="var(--color-text)" strokeWidth="2.5" strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      />
    </motion.svg>
  )
}
