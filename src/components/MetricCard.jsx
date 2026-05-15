import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '../lib/utils'
import { motion } from 'framer-motion'

export default function MetricCard({ label, value, trend, trendUp = true, icon: Icon, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="glass rounded-xl p-5 glass-hover"
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">{label}</p>
        {Icon && (
          <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
            <Icon className="w-3.5 h-3.5 text-sky-400" />
          </div>
        )}
      </div>
      <p className="text-2xl font-semibold text-white mono mb-2">{value}</p>
      {trend && (
        <div className={cn(
          'flex items-center gap-1 text-xs font-medium',
          trendUp ? 'text-green-400' : 'text-red-400'
        )}>
          {trendUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {trend} this week
        </div>
      )}
    </motion.div>
  )
}
