export const PRIORITY_CONFIG = {
  high:   { label: 'High',   color: 'text-red-400',    bg: 'bg-red-500/15',    border: 'border-red-500/30',    dot: 'bg-red-400' },
  medium: { label: 'Medium', color: 'text-amber-400',  bg: 'bg-amber-500/15',  border: 'border-amber-500/30',  dot: 'bg-amber-400' },
  low:    { label: 'Low',    color: 'text-emerald-400', bg: 'bg-emerald-500/15', border: 'border-emerald-500/30', dot: 'bg-emerald-400' },
}

export const TAG_COLORS = {
  design:       'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'ui/ux':      'bg-pink-500/20 text-pink-300 border-pink-500/30',
  devops:       'bg-sky-500/20 text-sky-300 border-sky-500/30',
  testing:      'bg-teal-500/20 text-teal-300 border-teal-500/30',
  backend:      'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  frontend:     'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  security:     'bg-red-500/20 text-red-300 border-red-500/30',
  charts:       'bg-orange-500/20 text-orange-300 border-orange-500/30',
  performance:  'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  database:     'bg-violet-500/20 text-violet-300 border-violet-500/30',
  planning:     'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  documentation:'bg-slate-500/20 text-slate-300 border-slate-500/30',
  setup:        'bg-gray-500/20 text-gray-300 border-gray-500/30',
  css:          'bg-blue-500/20 text-blue-300 border-blue-500/30',
}

export function getTagColor(tag) {
  return TAG_COLORS[tag.toLowerCase()] || 'bg-slate-500/20 text-slate-300 border-slate-500/30'
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function isOverdue(dateStr) {
  if (!dateStr) return false
  return new Date(dateStr) < new Date()
}

export const AVATAR_COLORS = {
  Apoorva: 'bg-primary-600 text-primary-100',
  Rahul:   'bg-emerald-700 text-emerald-100',
  Priya:   'bg-pink-700 text-pink-100',
}

export function getAvatarColor(name) {
  return AVATAR_COLORS[name] || 'bg-slate-700 text-slate-100'
}

export function getInitials(name) {
  if (!name) return '?'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export const BOARD_COLORS = [
  '#6366f1', '#ec4899', '#06b6d4', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6',
]
