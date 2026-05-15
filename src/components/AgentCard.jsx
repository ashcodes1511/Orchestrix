import { motion } from 'framer-motion'
import { CheckCircle2, Clock, Loader2, XCircle, AlertTriangle } from 'lucide-react'
import { cn } from '../lib/utils'

const statusConfig = {
  done: {
    icon: CheckCircle2,
    color: 'text-green-400',
    bg: 'bg-green-500/10 border-green-500/20',
    dot: 'bg-green-400',
    label: 'Done',
  },
  active: {
    icon: Loader2,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20',
    dot: 'bg-sky-400',
    label: 'Running',
    spin: true,
  },
  waiting: {
    icon: Clock,
    color: 'text-gray-500',
    bg: 'bg-white/3 border-white/5',
    dot: 'bg-gray-600',
    label: 'Waiting',
  },
  error: {
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/10 border-red-500/20',
    dot: 'bg-red-400',
    label: 'Error',
  },
  escalated: {
    icon: AlertTriangle,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    dot: 'bg-amber-400',
    label: 'Escalated',
  },
}

export default function AgentCard({ name, status, output, duration, index = 0 }) {
  const cfg = statusConfig[status] || statusConfig.waiting
  const Icon = cfg.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className={cn(
        'rounded-xl p-3.5 border flex items-start gap-3 transition-all duration-300',
        cfg.bg,
        status === 'active' && 'glow-blue'
      )}
    >
      {/* Icon */}
      <div className={cn('mt-0.5 shrink-0', cfg.color)}>
        <Icon className={cn('w-4.5 h-4.5', cfg.spin && 'animate-spin')} size={18} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className={cn(
            'text-sm font-medium',
            status === 'waiting' ? 'text-gray-500' : 'text-white'
          )}>
            {name}
          </p>
          <span className={cn('text-xs shrink-0', cfg.color)}>{cfg.label}</span>
        </div>
        {output && (
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{output}</p>
        )}
        {!output && status === 'waiting' && (
          <p className="text-xs text-gray-600 mt-1">Queued...</p>
        )}
      </div>

      {/* Duration */}
      {duration && (
        <span className="text-xs text-gray-600 mono shrink-0">{duration}ms</span>
      )}
    </motion.div>
  )
}
