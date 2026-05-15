import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Globe, Mail, Building2, Users, DollarSign, TrendingUp } from 'lucide-react'
import AgentCard from '../components/AgentCard.jsx'
import LeadScoreGauge from '../components/LeadScoreGauge.jsx'
import OutreachPreview from '../components/OutreachPreview.jsx'
import { useLead, MOCK_LEADS } from '../hooks/useLeads.js'
import { formatCurrency, getPriorityColor, cn } from '../lib/utils.js'

export default function LeadDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data } = useLead(id)
  const lead = data || MOCK_LEADS[0]

  const infoRows = [
    { icon: Mail,      label: 'Email',     value: lead.email },
    { icon: Globe,     label: 'Website',   value: lead.website },
    { icon: Building2, label: 'Industry',  value: lead.industry },
    { icon: Users,     label: 'Employees', value: lead.employees },
    { icon: DollarSign,label: 'Revenue',   value: lead.revenue },
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      {/* Back */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-2xl font-semibold text-white">{lead.company}</h1>
          <p className="text-gray-400 mt-1">{lead.contact} · {lead.email}</p>
        </div>
        <span className={cn('text-sm px-3 py-1.5 rounded-lg border', getPriorityColor(lead.priority))}>
          {lead.priority} PRIORITY
        </span>
      </motion.div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left: info + agents */}
        <div className="col-span-2 space-y-5">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-xl p-5"
          >
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Company Info</p>
            <div className="grid grid-cols-2 gap-3">
              {infoRows.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                  <span className="text-xs text-gray-500">{label}:</span>
                  <span className="text-xs text-white font-medium truncate">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Agent pipeline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass rounded-xl p-5"
          >
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Agent Pipeline</p>
            <div className="space-y-2.5">
              {lead.agents.map((agent, i) => (
                <AgentCard key={i} {...agent} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Outreach */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <OutreachPreview lead={lead} />
          </motion.div>
        </div>

        {/* Right: score + stats */}
        <div className="space-y-5">
          {/* Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-xl p-6 flex flex-col items-center gap-3"
          >
            <p className="text-xs text-gray-500 uppercase tracking-widest">Lead Score</p>
            <LeadScoreGauge score={lead.score} size={150} />
          </motion.div>

          {/* Deal stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass rounded-xl p-5 space-y-3"
          >
            <p className="text-xs text-gray-500 uppercase tracking-widest">Deal Intelligence</p>
            {[
              { label: 'Predicted Deal', value: formatCurrency(lead.predictedDeal), icon: DollarSign, color: 'text-sky-400' },
              { label: 'Win Probability', value: `${Math.round(lead.winProbability * 100)}%`, icon: TrendingUp, color: 'text-green-400' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="flex items-center justify-between p-3 bg-white/3 rounded-lg">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                  {label}
                </div>
                <span className={`text-sm font-semibold mono ${color}`}>{value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
