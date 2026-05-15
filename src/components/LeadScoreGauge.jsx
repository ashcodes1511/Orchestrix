import { motion } from 'framer-motion'
import { getScoreColor, getScoreLabel } from '../lib/utils'

export default function LeadScoreGauge({ score, size = 140 }) {
  const color = getScoreColor(score)
  const label = getScoreLabel(score)
  const r = 54
  const circumference = 2 * Math.PI * r
  const offset = circumference - (score / 100) * circumference
  const ringClass =
    score >= 70 ? 'score-ring-high' : score >= 40 ? 'score-ring-mid' : 'score-ring-low'

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox="0 0 140 140">
        {/* Track */}
        <circle
          cx="70" cy="70" r={r}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="10"
        />
        {/* Progress */}
        <motion.circle
          cx="70" cy="70" r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
          transform="rotate(-90 70 70)"
          className={ringClass}
        />
        {/* Score number */}
        <motion.text
          x="70" y="63"
          textAnchor="middle"
          fill="white"
          fontSize="30"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {score}
        </motion.text>
        {/* Label */}
        <motion.text
          x="70" y="83"
          textAnchor="middle"
          fill={color}
          fontSize="10"
          fontWeight="600"
          letterSpacing="3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {label}
        </motion.text>
      </svg>
    </div>
  )
}
