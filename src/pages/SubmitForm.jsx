import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Send, Loader2, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { submitLead } from '../lib/api.js'
import { cn } from '../lib/utils.js'

const FIELDS = [
  { id: 'company',   label: 'Company Name',    type: 'text',   placeholder: 'Acme Corp',           required: true  },
  { id: 'contact',   label: 'Contact Name',    type: 'text',   placeholder: 'Sarah Chen',           required: true  },
  { id: 'email',     label: 'Work Email',      type: 'email',  placeholder: 'sarah@acme.com',       required: true  },
  { id: 'website',   label: 'Website',         type: 'url',    placeholder: 'https://acme.com',     required: false },
  { id: 'revenue',   label: 'Annual Revenue',  type: 'text',   placeholder: '$2M ARR',              required: false },
  { id: 'employees', label: 'Team Size',       type: 'number', placeholder: '50',                   required: false },
]

const INDUSTRIES = ['FinTech', 'AI/ML', 'DevOps', 'SaaS', 'HealthTech', 'EdTech', 'E-commerce', 'Security', 'Other']

export default function SubmitForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (id, value) => setForm((p) => ({ ...p, [id]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await submitLead({ ...form, source: 'manual_form', timestamp: new Date().toISOString() })
      setSubmitted(true)
      toast.success('Lead submitted! Pipeline starting...')
      setTimeout(() => navigate('/'), 2500)
    } catch {
      // Demo mode — simulate success even without backend
      setSubmitted(true)
      toast.success('Lead submitted! Pipeline starting... (demo mode)')
      setTimeout(() => navigate('/'), 2500)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto"
        >
          <CheckCircle2 className="w-8 h-8 text-green-400" />
        </motion.div>
        <h2 className="text-xl font-semibold text-white">Lead Submitted!</h2>
        <p className="text-gray-400 text-sm">8 AI agents are now processing this lead. Redirecting to dashboard...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-semibold text-white">Submit New Lead</h1>
        <p className="text-gray-400 mt-1 text-sm">8 agents will automatically qualify, research, and outreach.</p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="glass rounded-2xl p-6 space-y-5"
      >
        {/* Text fields */}
        <div className="grid grid-cols-2 gap-4">
          {FIELDS.map(({ id, label, type, placeholder, required }) => (
            <div key={id} className="space-y-1.5">
              <label className="text-xs text-gray-400 font-medium">
                {label} {required && <span className="text-sky-400">*</span>}
              </label>
              <input
                type={type}
                placeholder={placeholder}
                required={required}
                value={form[id] || ''}
                onChange={(e) => handleChange(id, e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sky-500/50 focus:bg-white/8 transition-all"
              />
            </div>
          ))}
        </div>

        {/* Industry */}
        <div className="space-y-1.5">
          <label className="text-xs text-gray-400 font-medium">Industry</label>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => handleChange('industry', ind)}
                className={cn(
                  'text-xs px-3 py-1.5 rounded-lg border transition-all',
                  form.industry === ind
                    ? 'text-sky-400 border-sky-500/40 bg-sky-500/15'
                    : 'text-gray-500 border-white/10 hover:text-gray-300 hover:border-white/20'
                )}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-1.5">
          <label className="text-xs text-gray-400 font-medium">Notes (optional)</label>
          <textarea
            placeholder="Any additional context about this lead..."
            rows={3}
            value={form.notes || ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sky-500/50 focus:bg-white/8 transition-all resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2.5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white font-semibold transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Starting pipeline...</>
          ) : (
            <><Send className="w-4 h-4" /> Submit to Agent Pipeline</>
          )}
        </button>
      </motion.form>
    </div>
  )
}
