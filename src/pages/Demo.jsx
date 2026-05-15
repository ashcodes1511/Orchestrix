import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, RotateCcw, Zap, CheckCircle2 } from 'lucide-react'
import AgentCard from '../components/AgentCard.jsx'
import LeadScoreGauge from '../components/LeadScoreGauge.jsx'
import AgentPipeline from '../components/AgentPipeline.jsx'
import OutreachPreview from '../components/OutreachPreview.jsx'
import { formatCurrency } from '../lib/utils.js'

const DEMO_LEAD = {
  company: 'Acme Corp',
  contact: 'Sarah Chen',
  email: 'sarah@acme.com',
  industry: 'FinTech',
  revenue: '$2.4M ARR',
}

const DEMO_STEPS = [
  { name: 'Intake Agent',        output: 'Parsed webhook — Acme Corp, FinTech, $2.4M ARR',              duration: 340  },
  { name: 'Qualification Agent', output: 'Score: 92/100 — HIGH priority lead',                           duration: 820  },
  { name: 'Competitor Intel',    output: 'Found 3 competitors: Stripe, Plaid, Brex. Gap identified.',   duration: 1240 },
  { name: 'Revenue Prediction',  output: '$120k ARR predicted — 84% confidence',                        duration: 650  },
  { name: 'Win/Loss Prediction', output: 'Win probability: 76% — Strong buying signals',                duration: 430  },
  { name: 'Outreach Agent',      output: 'Personalized email + LinkedIn message drafted & sent',        duration: 980  },
  { name: 'Escalation Agent',    output: 'Risk score low — no escalation required',                     duration: 120  },
  { name: 'CRM Sync + Slack',    output: 'HubSpot deal $120k created · #deals Slack notified ✓',       duration: 560  },
]

const STEP_DELAYS = [600, 1200, 1900, 2700, 3400, 4100, 4700, 5300]

const RESULT_STATS = [
  { label: 'Lead Score',       value: '92/100',  color: 'text-green-400' },
  { label: 'Predicted ARR',    value: '$120k',   color: 'text-sky-400'   },
  { label: 'Win Probability',  value: '76%',     color: 'text-purple-400'},
  { label: 'Time to Qualify',  value: '5.8s',    color: 'text-amber-400' },
]

export default function Demo() {
  const [running, setRunning] = useState(false)
  const [agents, setAgents] = useState([])
  const [score, setScore] = useState(null)
  const [done, setDone] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [showOutreach, setShowOutreach] = useState(false)

  async function runDemo() {
    setRunning(true)
    setAgents([])
    setScore(null)
    setDone(false)
    setShowOutreach(false)
    setCurrentStep(0)

    for (let i = 0; i < DEMO_STEPS.length; i++) {
      await new Promise((r) => setTimeout(r, i === 0 ? 600 : 700))

      setCurrentStep(i + 1)
      setAgents((prev) => [
        ...prev,
        { ...DEMO_STEPS[i], status: 'done', index: i },
      ])

      if (i === 1) setScore(92)
      if (i === 5) setShowOutreach(true)
    }

    setDone(true)
    setRunning(false)
  }

  function reset() {
    setRunning(false)
    setAgents([])
    setScore(null)
    setDone(false)
    setCurrentStep(-1)
    setShowOutreach(false)
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3"
      >
        <div className="inline-flex items-center gap-2 text-xs text-sky-400 border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 rounded-full">
          <Zap className="w-3.5 h-3.5" />
          Live Hackathon Demo
        </div>
        <h1 className="text-4xl font-bold text-white">8 Agents. One Deal. 6 Seconds.</h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Watch ORCHESTRIX automatically qualify, research, and outreach a $120k ARR partner deal in real-time.
        </p>
      </motion.div>

      {/* Pipeline progress */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-xl p-5"
      >
        <AgentPipeline currentStep={currentStep} />
      </motion.div>

      {/* Run button */}
      <div className="flex justify-center gap-3">
        <button
          onClick={runDemo}
          disabled={running}
          className="flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-sky-500 hover:bg-sky-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-base transition-all hover:scale-105 active:scale-95 glow-blue"
        >
          <Play className="w-5 h-5" />
          {running ? 'Pipeline running...' : 'Run Live Demo'}
        </button>
        {(agents.length > 0 || done) && (
          <button
            onClick={reset}
            className="flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        )}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-2 gap-6">
        {/* Agent cards */}
        <div className="space-y-2.5">
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Agent Pipeline</p>
          <AnimatePresence>
            {agents.map((agent, i) => (
              <AgentCard key={i} {...agent} index={i} />
            ))}
          </AnimatePresence>
          {!running && agents.length === 0 && (
            <div className="text-center py-12 text-gray-600 text-sm">
              Press "Run Live Demo" to start
            </div>
          )}
        </div>

        {/* Right panel */}
        <div className="space-y-5">
          {/* Score */}
          <AnimatePresence>
            {score && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-xl p-6 flex flex-col items-center gap-4"
              >
                <p className="text-xs text-gray-500 uppercase tracking-widest">Lead Score</p>
                <LeadScoreGauge score={score} size={160} />
                <p className="text-sm text-gray-400 text-center">
                  <span className="text-green-400 font-medium">Acme Corp</span> — Top 5% of all leads
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result stats */}
          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-xl p-5 space-y-4"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <p className="text-sm font-medium text-white">Pipeline Complete</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {RESULT_STATS.map((stat) => (
                    <div key={stat.label} className="bg-white/3 rounded-lg p-3 text-center">
                      <p className={`text-xl font-bold mono ${stat.color}`}>{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Outreach preview */}
          <AnimatePresence>
            {showOutreach && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <OutreachPreview lead={DEMO_LEAD} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
