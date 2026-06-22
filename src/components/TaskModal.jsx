import React, { useState } from 'react'
import { useKanban } from '../context/KanbanContext'
import { PRIORITY_CONFIG, getTagColor, formatDate, isOverdue, getAvatarColor, getInitials } from '../utils/helpers'

export default function TaskModal({ task, columnId, onClose }) {
  const { state, dispatch } = useKanban()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    title: task.title,
    description: task.description,
    priority: task.priority,
    assignee: task.assignee,
    dueDate: task.dueDate,
    tags: task.tags.join(', '),
  })

  const activeBoard = state.boards.find(b => b.id === state.activeBoardId)
  const allCols = state.columns[state.activeBoardId] || []
  const currentCol = allCols.find(c => c.id === columnId)

  function handleSave() {
    dispatch({
      type: 'UPDATE_TASK',
      columnId,
      taskId: task.id,
      updates: {
        title: form.title,
        description: form.description,
        priority: form.priority,
        assignee: form.assignee,
        dueDate: form.dueDate,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      },
    })
    setEditing(false)
  }

  function handleDelete() {
    if (confirm('Delete this task?')) {
      dispatch({ type: 'DELETE_TASK', columnId, taskId: task.id })
      onClose()
    }
  }

  const p = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-dark-800 border border-slate-700/50 rounded-2xl w-full max-w-lg shadow-2xl animate-bounce-in overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Color accent bar */}
        <div className="h-1 w-full" style={{ backgroundColor: activeBoard?.color || '#6366f1' }} />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0 mr-3">
              {editing ? (
                <input
                  className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-2 text-white font-semibold text-lg focus:outline-none focus:border-primary-500"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                />
              ) : (
                <h2 className="text-white font-semibold text-lg leading-tight">{task.title}</h2>
              )}
              <div className="flex items-center gap-2 mt-1.5">
                <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${p.bg} ${p.color} ${p.border}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                  {p.label}
                </span>
                {currentCol && (
                  <span className="text-xs text-slate-500 px-2 py-0.5 rounded-full bg-slate-700/50">
                    {currentCol.title}
                  </span>
                )}
              </div>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-slate-700 transition-colors flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="space-y-4">
            {/* Description */}
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">Description</label>
              {editing ? (
                <textarea
                  rows={3}
                  className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 resize-none"
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Add a description..."
                />
              ) : (
                <p className="text-sm text-slate-400 leading-relaxed">
                  {task.description || <span className="text-slate-600 italic">No description</span>}
                </p>
              )}
            </div>

            {/* Grid details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">Assignee</label>
                {editing ? (
                  <input
                    className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
                    value={form.assignee}
                    onChange={e => setForm(f => ({ ...f, assignee: e.target.value }))}
                    placeholder="Name..."
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    {task.assignee ? (
                      <>
                        <div className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${getAvatarColor(task.assignee)}`}>
                          {getInitials(task.assignee)}
                        </div>
                        <span className="text-sm text-white">{task.assignee}</span>
                      </>
                    ) : <span className="text-sm text-slate-600">Unassigned</span>}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">Due Date</label>
                {editing ? (
                  <input
                    type="date"
                    className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
                    value={form.dueDate}
                    onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                  />
                ) : (
                  <span className={`text-sm ${task.dueDate ? (isOverdue(task.dueDate) ? 'text-red-400' : 'text-slate-300') : 'text-slate-600'}`}>
                    {task.dueDate ? formatDate(task.dueDate) : 'No due date'}
                    {isOverdue(task.dueDate) && ' ⚠ Overdue'}
                  </span>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">Priority</label>
                {editing ? (
                  <select
                    className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
                    value={form.priority}
                    onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                ) : (
                  <span className={`text-sm font-medium ${p.color}`}>{p.label}</span>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">Tags</label>
                {editing ? (
                  <input
                    className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
                    value={form.tags}
                    onChange={e => setForm(f => ({ ...f, tags: e.target.value }))}
                    placeholder="tag1, tag2..."
                  />
                ) : (
                  <div className="flex flex-wrap gap-1">
                    {task.tags.length ? task.tags.map(tag => (
                      <span key={tag} className={`text-xs px-2 py-0.5 rounded-full border ${getTagColor(tag)}`}>{tag}</span>
                    )) : <span className="text-sm text-slate-600">None</span>}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-700/50">
            <button
              onClick={handleDelete}
              className="text-red-400 hover:text-red-300 text-sm px-3 py-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
            >
              Delete task
            </button>
            <div className="flex gap-2">
              {editing ? (
                <>
                  <button onClick={() => setEditing(false)} className="text-slate-400 hover:text-white text-sm px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors">
                    Cancel
                  </button>
                  <button onClick={handleSave} className="text-white text-sm px-4 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 transition-colors font-medium">
                    Save changes
                  </button>
                </>
              ) : (
                <button onClick={() => setEditing(true)} className="text-white text-sm px-4 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 transition-colors font-medium flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit task
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
