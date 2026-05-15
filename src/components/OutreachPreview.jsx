import { Mail, Linkedin, Copy, CheckCheck } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../lib/utils'

export default function OutreachPreview({ lead }) {
  const [copied, setCopied] = useState(false)
  const [tab, setTab] = useState('email')

  const emailContent = `Subject: Partnership Opportunity — ${lead?.company || 'Your Company'}

Hi ${lead?.contact?.split(' ')[0] || 'there'},

I came across ${lead?.company || 'your company'} and was impressed by your work in the ${lead?.industry || 'tech'} space.

We've helped similar companies in ${lead?.industry || 'your space'} increase partner-driven revenue by 3x. Given your current traction at ${lead?.revenue || 'your stage'}, I think there's a compelling fit.

Would you be open to a 20-minute call this week to explore a potential partnership?

Best,
[Your Name]
ORCHESTRIX Partner Team`

  const linkedinContent = `Hi ${lead?.contact?.split(' ')[0] || 'there'} 👋

Saw what you're building at ${lead?.company || 'your company'} — really impressive traction in ${lead?.industry || 'the space'}.

We work with B2B SaaS teams at your stage to unlock $100k+ in partner-driven revenue. Would love to share how we've done it for similar companies.

Open to a quick connect?`

  const content = tab === 'email' ? emailContent : linkedinContent

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-white">Outreach Preview</h3>
        <button
          onClick={handleCopy}
          className={cn(
            'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all',
            copied
              ? 'text-green-400 border-green-500/30 bg-green-500/10'
              : 'text-gray-400 border-white/10 hover:text-white hover:border-white/20'
          )}
        >
          {copied ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTab('email')}
          className={cn(
            'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all',
            tab === 'email'
              ? 'text-sky-400 border-sky-500/30 bg-sky-500/10'
              : 'text-gray-500 border-white/5 hover:text-gray-300'
          )}
        >
          <Mail className="w-3.5 h-3.5" />
          Email
        </button>
        <button
          onClick={() => setTab('linkedin')}
          className={cn(
            'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all',
            tab === 'linkedin'
              ? 'text-blue-400 border-blue-500/30 bg-blue-500/10'
              : 'text-gray-500 border-white/5 hover:text-gray-300'
          )}
        >
          <Linkedin className="w-3.5 h-3.5" />
          LinkedIn
        </button>
      </div>

      {/* Content */}
      <pre className="text-xs text-gray-300 whitespace-pre-wrap leading-relaxed font-sans bg-white/3 rounded-lg p-4 border border-white/5 max-h-64 overflow-y-auto">
        {content}
      </pre>
    </div>
  )
}
