import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

const PIPELINE_STAGES = [
  { id: 'intake',      label: 'Intake',      sub: 'Parse & validate' },
  { id: 'qualify',     label: 'Qualify',     sub: 'Score 0–100' },
  { id: 'parallel',    label: 'Research',    sub: '3 agents parallel', parallel: true },
  { id: 'outreach',    label: 'Outreach',    sub: 'Email + LinkedIn' },
  { id: 'escalation',  label: 'Escalate',    sub: 'Risk check' },
  { id: 'crm',         label: 'CRM + Slack', sub: 'Sync & notify' },
]

const statusColor = {
  done:    'bg-green-500 border-green-400',
  active:  'bg-sky-500 border-sky-400 animate-pulse',
  waiting: 'bg-gray-700 border-gray-600',
  error:   'bg-red-500 border-red-400',
}

export default function AgentPipeline({ currentStep = -1 }) {
  return (
    <div className="flex items-center gap-0 overflow-x-auto pb-2">
      {PIPELINE_STAGES.map((stage, i) => {
        const stepStatus =
          i < currentStep ? 'done' :
          i === currentStep ? 'active' : 'waiting'

        return (
          <div key={stage.id} className="flex items-center">
            {/* Node */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-1.5 min-w-[80px]"
            >
              <div className={cn(
                'w-3 h-3 rounded-full border-2 transition-all duration-500',
                statusColor[stepStatus]
              )} />
              <p className={cn(
                'text-xs font-medium text-center whitespace-nowrap',
                stepStatus === 'done' ? 'text-green-400' :
                stepStatus === 'active' ? 'text-sky-400' : 'text-gray-600'
              )}>
                {stage.label}
              </p>
              <p className="text-[10px] text-gray-600 text-center whitespace-nowrap">
                {stage.sub}
              </p>
            </motion.div>

            {/* Connector */}
            {i < PIPELINE_STAGES.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                className={cn(
                  'h-px w-8 mx-1 transition-all duration-700 origin-left',
                  i < currentStep ? 'bg-green-500/60' :
                  i === currentStep ? 'bg-sky-500/60' : 'bg-white/8'
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
