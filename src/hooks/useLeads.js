import { useQuery } from '@tanstack/react-query'
import { getLeads, getLead, getMetrics } from '../lib/api'

export function useLeads() {
  return useQuery({
    queryKey: ['leads'],
    queryFn: async () => {
      try {
        const res = await getLeads()
        return res.data
      } catch {
        return MOCK_LEADS
      }
    },
    refetchInterval: 5000,
  })
}

export function useLead(id) {
  return useQuery({
    queryKey: ['lead', id],
    queryFn: async () => {
      try {
        const res = await getLead(id)
        return res.data
      } catch {
        return MOCK_LEADS.find((l) => l.id === id) || MOCK_LEADS[0]
      }
    },
    enabled: !!id,
  })
}

export function useMetrics() {
  return useQuery({
    queryKey: ['metrics'],
    queryFn: async () => {
      try {
        const res = await getMetrics()
        return res.data
      } catch {
        return MOCK_METRICS
      }
    },
    refetchInterval: 10000,
  })
}

// Mock data so the UI works without a backend
export const MOCK_LEADS = [
  {
    id: 'lead_001',
    company: 'Acme Corp',
    contact: 'Sarah Chen',
    email: 'sarah@acme.com',
    website: 'acme.com',
    industry: 'FinTech',
    score: 92,
    priority: 'HIGH',
    status: 'outreach_sent',
    revenue: '$2.4M ARR',
    employees: 85,
    winProbability: 0.76,
    predictedDeal: 120000,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    agents: [
      { name: 'Intake Agent', status: 'done', output: 'Lead profile created', duration: 340 },
      { name: 'Qualification Agent', status: 'done', output: 'Score: 92/100 — HIGH priority', duration: 820 },
      { name: 'Competitor Intel', status: 'done', output: 'Found 3 competitors: Stripe, Plaid, Brex', duration: 1200 },
      { name: 'Revenue Prediction', status: 'done', output: '$120k ARR predicted (confidence: 84%)', duration: 650 },
      { name: 'Win/Loss Prediction', status: 'done', output: 'Win probability: 76%', duration: 430 },
      { name: 'Outreach Agent', status: 'done', output: 'Email + LinkedIn message sent', duration: 980 },
      { name: 'Escalation Agent', status: 'done', output: 'No escalation needed', duration: 120 },
      { name: 'CRM Sync + Slack', status: 'done', output: 'HubSpot deal $120k created ✓', duration: 560 },
    ],
  },
  {
    id: 'lead_002',
    company: 'NovaTech AI',
    contact: 'Marcus Williams',
    email: 'marcus@novatech.ai',
    website: 'novatech.ai',
    industry: 'AI/ML',
    score: 78,
    priority: 'HIGH',
    status: 'qualified',
    revenue: '$800k ARR',
    employees: 32,
    winProbability: 0.61,
    predictedDeal: 85000,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    agents: [
      { name: 'Intake Agent', status: 'done', output: 'Lead profile created', duration: 290 },
      { name: 'Qualification Agent', status: 'done', output: 'Score: 78/100 — HIGH priority', duration: 710 },
      { name: 'Competitor Intel', status: 'done', output: 'Found 2 competitors: OpenAI, Cohere', duration: 1100 },
      { name: 'Revenue Prediction', status: 'done', output: '$85k ARR predicted', duration: 580 },
      { name: 'Win/Loss Prediction', status: 'active', output: 'Analyzing deal signals...', duration: null },
      { name: 'Outreach Agent', status: 'waiting', output: null, duration: null },
      { name: 'Escalation Agent', status: 'waiting', output: null, duration: null },
      { name: 'CRM Sync + Slack', status: 'waiting', output: null, duration: null },
    ],
  },
  {
    id: 'lead_003',
    company: 'CloudBase Inc',
    contact: 'Priya Patel',
    email: 'priya@cloudbase.io',
    website: 'cloudbase.io',
    industry: 'DevOps',
    score: 45,
    priority: 'MEDIUM',
    status: 'intake',
    revenue: '$200k ARR',
    employees: 12,
    winProbability: 0.38,
    predictedDeal: 30000,
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    agents: [
      { name: 'Intake Agent', status: 'done', output: 'Lead profile created', duration: 310 },
      { name: 'Qualification Agent', status: 'active', output: 'Scoring in progress...', duration: null },
      { name: 'Competitor Intel', status: 'waiting', output: null, duration: null },
      { name: 'Revenue Prediction', status: 'waiting', output: null, duration: null },
      { name: 'Win/Loss Prediction', status: 'waiting', output: null, duration: null },
      { name: 'Outreach Agent', status: 'waiting', output: null, duration: null },
      { name: 'Escalation Agent', status: 'waiting', output: null, duration: null },
      { name: 'CRM Sync + Slack', status: 'waiting', output: null, duration: null },
    ],
  },
]

export const MOCK_METRICS = {
  totalPipeline: 340000,
  activeLeads: 24,
  avgScore: 78,
  winRate: 64,
  dealsThisWeek: 3,
  outreachSent: 18,
  revenueChartData: [
    { month: 'Jan', value: 45000 },
    { month: 'Feb', value: 72000 },
    { month: 'Mar', value: 98000 },
    { month: 'Apr', value: 125000 },
    { month: 'May', value: 160000 },
    { month: 'Jun', value: 210000 },
  ],
  scoreDistribution: [
    { range: '0-30', count: 2 },
    { range: '31-50', count: 5 },
    { range: '51-70', count: 8 },
    { range: '71-90', count: 12 },
    { range: '91-100', count: 4 },
  ],
}
