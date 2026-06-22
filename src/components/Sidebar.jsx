import React, { useState } from 'react'
import { useKanban } from '../context/KanbanContext'
import { BOARD_COLORS } from '../utils/helpers'

export default function Sidebar({ onClose }) {
  const { state, dispatch } = useKanban()
  const [showAddBoard, setShowAddBoard] = useState(false)
  const [newBoardTitle, setNewBoardTitle] = useState('')
  const [selectedColor, setSelectedColor] = useState(BOARD_COLORS[0])

  const totalTasks = Object.values(state.tasks).flat().length
  const doneTasks = Object.entries(state.tasks)
    .filter(([colId]) => {
      const allCols = Object.values(state.columns).flat()
      const col = allCols.find(c => c.id === colId)
      return col?.title?.toLowerCase() === 'done' || col?.title?.toLowerCase() === 'completed'
    })
    .flatMap(([, tasks]) => tasks).length

  function handleAddBoard(e) {
    e.preventDefault()
    if (!newBoardTitle.trim()) return
    dispatch({ type: 'ADD_BOARD', title: newBoardTitle.trim(), color: selectedColor })
    setNewBoardTitle('')
    setShowAddBoard(false)
  }

  return (
    <aside className="w-64 h-full bg-dark-800 border-r border-slate-700/50 flex flex-col">
      {/* Logo */}
      <div className="p-5 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
          </div>
          <div>
            <h1 className="text-white font-semibold text-sm">KanbanPro</h1>
            <p className="text-slate-500 text-xs">Task Manager</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-dark-700/60 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">{totalTasks}</p>
            <p className="text-slate-400 text-xs mt-0.5">Total Tasks</p>
          </div>
          <div className="bg-dark-700/60 rounded-lg p-3">
            <p className="text-2xl font-bold text-emerald-400">{doneTasks}</p>
            <p className="text-slate-400 text-xs mt-0.5">Completed</p>
          </div>
        </div>
        {totalTasks > 0 && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Overall Progress</span>
              <span>{Math.round((doneTasks / totalTasks) * 100)}%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-600 to-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${(doneTasks / totalTasks) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Boards */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="flex items-center justify-between mb-2 px-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Boards</span>
          <button
            onClick={() => setShowAddBoard(!showAddBoard)}
            className="w-5 h-5 text-slate-400 hover:text-white transition-colors"
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {showAddBoard && (
          <form onSubmit={handleAddBoard} className="mb-3 p-3 bg-dark-700/60 rounded-lg space-y-2 animate-slide-in">
            <input
              autoFocus
              value={newBoardTitle}
              onChange={e => setNewBoardTitle(e.target.value)}
              placeholder="Board name..."
              className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500"
            />
            <div className="flex gap-1.5 flex-wrap">
              {BOARD_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className="w-5 h-5 rounded-full transition-transform hover:scale-110"
                  style={{ backgroundColor: c, outline: selectedColor === c ? `2px solid ${c}` : 'none', outlineOffset: '2px' }}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="submit" className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-xs py-1.5 rounded-lg transition-colors">
                Create
              </button>
              <button type="button" onClick={() => setShowAddBoard(false)} className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs py-1.5 rounded-lg transition-colors">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="space-y-1">
          {state.boards.map(board => {
            const boardCols = state.columns[board.id] || []
            const boardTaskCount = boardCols.reduce((sum, col) => sum + (state.tasks[col.id]?.length || 0), 0)
            const isActive = state.activeBoardId === board.id
            return (
              <button
                key={board.id}
                onClick={() => { dispatch({ type: 'SET_ACTIVE_BOARD', boardId: board.id }); onClose?.() }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                  isActive ? 'bg-primary-600/20 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: board.color }} />
                <span className="text-sm font-medium flex-1 text-left truncate">{board.title}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? 'bg-primary-500/30 text-primary-300' : 'bg-slate-700 text-slate-500'}`}>
                  {boardTaskCount}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold text-white">AP</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Apoorva</p>
            <p className="text-xs text-slate-500 truncate">B.Tech CSE</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
