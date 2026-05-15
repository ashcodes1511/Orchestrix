import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { DollarSign, Users, Target, TrendingUp, ExternalLink, ChevronRight } from 'lucide-react'
import MetricCard from '../components/MetricCard.jsx'
import LiveFeed from '../components/LiveFeed.jsx'
import LeadScoreGauge from '../components/LeadScoreGauge.jsx'
import { useLeads, useMetrics, MOCK_LEADS, MOCK_METRICS } from '../hooks/useLeads.js'
import { formatCurrency, getPriorityColor, cn } from '../lib/utils.js'

const statusLabel = {
  intake: 'Intake',
  qualified: 'Qualified',
  outreach_sent: 'Outreach Sent',
  deal_created: 'Deal Created',
  closed: 'Closed',
}
const statusColor = {
  intake: 'text-gray-400 bg-white/5 border-white/10',
  qualified: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  outreach_sent: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  deal_created: 'text-green-400 bg-green-500/10 border-green-500/20',
  closed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { data: leadsData } = useLeads()
  const { data: metricsData } = useMetrics()

  const leads = leadsData || MOCK_LEADS
  const metrics = metricsData || MOCK_METRICS

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end justify-between"
      >
        <div>
          <h1 className="text-2xl font-semibold text-white">Partner Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">AI-powered acquisition across 8 agents</p>
        </div>
        <button
          onClick={() => navigate('/submit')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium transition-colors"
        >
          + New Lead
        </button>
      </motion.div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Total Pipeline" value={formatCurrency(metrics.totalPipeline)} trend="+$48k" trendUp icon={DollarSign} delay={0} />
        <MetricCard label="Active Leads"   value={metrics.activeLeads}                  trend="+3"    trendUp icon={Users}       delay={0.05} />
        <MetricCard label="Avg Lead Score" value={`${metrics.avgScore}/100`}            trend="+5pts" trendUp icon={Target}      delay={0.1} />
        <MetricCard label="Win Rate"       value={`${metrics.winRate}%`}               trend="+8%"   trendUp icon={TrendingUp}  delay={0.15} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Revenue chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-2 glass rounded-xl p-5"
        >
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Pipeline Growth</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={metrics.revenueChartData}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#0ea5e9" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip
                contentStyle={{ background: 'rgba(15,15,25,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#e2e8f0' }}
                formatter={(v) => [formatCurrency(v), 'Pipeline']}
              />
              <Area type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2} fill="url(#areaGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Score distribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-xl p-5"
        >
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Score Distribution</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={metrics.scoreDistribution} barSize={20}>
              <XAxis dataKey="range" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'rgba(15,15,25,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#e2e8f0' }}
              />
              <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Leads + Live Feed */}
      <div className="grid grid-cols-3 gap-4">
        {/* Leads table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="col-span-2 glass rounded-xl overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-sm font-medium text-white">Active Leads</h2>
            <span className="text-xs text-gray-500">{leads.length} leads</span>
          </div>
          <div className="divide-y divide-white/5">
            {leads.map((lead, i) => (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                onClick={() => navigate(`/lead/${lead.id}`)}
                className="px-5 py-4 flex items-center gap-4 hover:bg-white/3 cursor-pointer transition-colors group"
              >
                {/* Company */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white group-hover:text-sky-400 transition-colors">
                    {lead.company}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{lead.contact} · {lead.industry}</p>
                </div>

                {/* Score gauge small */}
                <LeadScoreGauge score={lead.score} size={52} />

                {/* Deal size */}
                <div className="text-right min-w-[80px]">
                  <p className="text-sm font-medium text-white mono">{formatCurrency(lead.predictedDeal)}</p>
                  <p className="text-xs text-gray-500">predicted</p>
                </div>

                {/* Status badge */}
                <span className={cn(
                  'text-xs px-2.5 py-1 rounded-lg border whitespace-nowrap',
                  statusColor[lead.status] || 'text-gray-400 bg-white/5 border-white/10'
                )}>
                  {statusLabel[lead.status] || lead.status}
                </span>

                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Live feed */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass rounded-xl p-5 h-[420px]"
        >
          <LiveFeed />
        </motion.div>
      </div>
    </div>
  )
}
