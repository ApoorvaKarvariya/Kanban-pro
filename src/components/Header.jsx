import React, { useState } from 'react'
import { useKanban } from '../context/KanbanContext'

export default function Header({ searchQuery, setSearchQuery, filterPriority, setFilterPriority, onMenuClick }) {
  const { state, dispatch } = useKanban()
  const [showAddCol, setShowAddCol] = useState(false)
  const [newColTitle, setNewColTitle] = useState('')

  const activeBoard = state.boards.find(b => b.id === state.activeBoardId)

  function handleDeleteBoard() {
    if (state.boards.length <= 1) return alert('At least one board required.')
    if (!confirm(`Delete board "${activeBoard?.title}"?`)) return
    dispatch({ type: 'DELETE_BOARD', boardId: state.activeBoardId })
  }

  function handleAddColumn(e) {
    e.preventDefault()
    if (!newColTitle.trim()) return
    dispatch({ type: 'ADD_COLUMN', boardId: state.activeBoardId, title: newColTitle.trim() })
    setNewColTitle('')
    setShowAddCol(false)
  }

  const totalTasks = (state.columns[state.activeBoardId] || [])
    .reduce((sum, col) => sum + (state.tasks[col.id]?.length || 0), 0)

  return (
    <header className="h-16 flex-shrink-0 border-b border-slate-700/50 bg-dark-800/80 backdrop-blur-sm flex items-center px-6 gap-4 sticky top-0 z-10">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Board title */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {activeBoard && (
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: activeBoard.color }} />
        )}
        <div>
          <h1 className="text-white font-semibold text-base leading-tight">{activeBoard?.title || 'Board'}</h1>
          <p className="text-slate-500 text-xs">{totalTasks} tasks</p>
        </div>
      </div>

      <div className="flex-1" />

      {/* Search */}
      <div className="relative hidden sm:block">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          className="bg-dark-700/60 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 w-52 transition-all focus:w-64"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Priority filter */}
      <select
        value={filterPriority}
        onChange={e => setFilterPriority(e.target.value)}
        className="bg-dark-700/60 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary-500 hidden sm:block"
      >
        <option value="">All Priority</option>
        <option value="high">🔴 High</option>
        <option value="medium">🟡 Medium</option>
        <option value="low">🟢 Low</option>
      </select>

      {/* Add column */}
      {showAddCol ? (
        <form onSubmit={handleAddColumn} className="flex items-center gap-2 animate-slide-in">
          <input
            autoFocus
            value={newColTitle}
            onChange={e => setNewColTitle(e.target.value)}
            placeholder="Column name..."
            className="bg-dark-700 border border-slate-600 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 w-36"
          />
          <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white text-sm px-3 py-2 rounded-xl transition-colors">Add</button>
          <button type="button" onClick={() => setShowAddCol(false)} className="text-slate-400 hover:text-white text-sm px-2 py-2">✕</button>
        </form>
      ) : (
        <button
          onClick={() => setShowAddCol(true)}
          className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm px-4 py-2 rounded-xl transition-all font-medium shadow-lg shadow-primary-900/30 hover:shadow-primary-900/50 flex-shrink-0"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span className="hidden sm:inline">Add Column</span>
        </button>
      )}
    </header>
  )
}
