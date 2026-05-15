import { motion, AnimatePresence } from 'framer-motion'
import { Activity } from 'lucide-react'
import { formatDate } from '../lib/utils'

const typeColors = {
  agent_start:    'text-sky-400',
  agent_complete: 'text-green-400',
  agent_error:    'text-red-400',
  score_computed: 'text-amber-400',
  outreach_sent:  'text-purple-400',
  crm_updated:    'text-teal-400',
  escalation:     'text-orange-400',
  info:           'text-gray-400',
}

const typeDot = {
  agent_start:    'bg-sky-400',
  agent_complete: 'bg-green-400',
  agent_error:    'bg-red-400',
  score_computed: 'bg-amber-400',
  outreach_sent:  'bg-purple-400',
  crm_updated:    'bg-teal-400',
  escalation:     'bg-orange-400',
  info:           'bg-gray-500',
}

// Static mock events for demo
const MOCK_EVENTS = [
  { id: 1, type: 'crm_updated',    message: 'HubSpot deal $120k created for Acme Corp',       time: new Date(Date.now() - 60000).toISOString() },
  { id: 2, type: 'outreach_sent',  message: 'Email + LinkedIn sent to sarah@acme.com',          time: new Date(Date.now() - 120000).toISOString() },
  { id: 3, type: 'score_computed', message: 'Acme Corp scored 92/100 — HIGH priority',          time: new Date(Date.now() - 180000).toISOString() },
  { id: 4, type: 'agent_complete', message: 'Win/Loss agent: 76% win probability',              time: new Date(Date.now() - 240000).toISOString() },
  { id: 5, type: 'agent_complete', message: 'Revenue prediction: $120k ARR (84% confidence)',  time: new Date(Date.now() - 300000).toISOString() },
  { id: 6, type: 'agent_start',    message: 'Intake agent processing NovaTech AI webhook',      time: new Date(Date.now() - 360000).toISOString() },
  { id: 7, type: 'agent_complete', message: 'Competitor intel: 3 competitors identified',       time: new Date(Date.now() - 420000).toISOString() },
  { id: 8, type: 'info',           message: 'CloudBase Inc form submitted',                     time: new Date(Date.now() - 480000).toISOString() },
]

export default function LiveFeed({ events = [] }) {
  const displayEvents = events.length > 0 ? events : MOCK_EVENTS

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-4 h-4 text-sky-400" />
        <h3 className="text-sm font-medium text-white">Live Feed</h3>
        <div className="ml-auto flex items-center gap-1.5 text-xs text-gray-500">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 status-pulse" />
          Live
        </div>
      </div>

      <div className="space-y-3 overflow-y-auto flex-1">
        <AnimatePresence initial={false}>
          {displayEvents.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-start gap-2.5"
            >
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${typeDot[event.type] || 'bg-gray-500'}`} />
              <div className="flex-1 min-w-0">
                <p className={`text-xs leading-relaxed ${typeColors[event.type] || 'text-gray-400'}`}>
                  {event.message}
                </p>
                <p className="text-[10px] text-gray-600 mt-0.5 mono">
                  {formatDate(event.time)}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
