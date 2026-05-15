import { NavLink } from 'react-router-dom'
import { Brain, LayoutDashboard, Play, PlusCircle, Zap } from 'lucide-react'
import { cn } from '../lib/utils'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/demo', label: 'Live Demo', icon: Play },
  { to: '/submit', label: 'New Lead', icon: PlusCircle },
]

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-500/30 flex items-center justify-center">
            <Brain className="w-4 h-4 text-sky-400" />
          </div>
          <span className="font-semibold text-white tracking-wide">
            ORCHESTRIX
          </span>
          <span className="text-xs text-sky-400 border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 rounded font-mono">
            v1.0
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-sky-500/15 text-sky-400 border border-sky-500/25'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                )
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 status-pulse" />
          <span>8 agents online</span>
          <Zap className="w-3.5 h-3.5 text-sky-400 ml-1" />
        </div>
      </div>
    </nav>
  )
}
