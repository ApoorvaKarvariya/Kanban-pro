import React, { useState } from 'react'
import { useKanban } from '../context/KanbanContext'
import Column from './Column'
import Header from './Header'
import { useDragDrop } from '../hooks/useDragDrop'

export default function Board() {
  const { state } = useKanban()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterPriority, setFilterPriority] = useState('')
  const [showSidebar, setShowSidebar] = useState(false)
  const dragDrop = useDragDrop()

  const activeBoardId = state.activeBoardId
  const columns = state.columns[activeBoardId] || []

  function getFilteredTasks(columnId) {
    let tasks = state.tasks[columnId] || []
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      tasks = tasks.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q) ||
        t.tags?.some(tag => tag.toLowerCase().includes(q)) ||
        t.assignee?.toLowerCase().includes(q)
      )
    }
    if (filterPriority) {
      tasks = tasks.filter(t => t.priority === filterPriority)
    }
    return tasks
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
        onMenuClick={() => setShowSidebar(true)}
      />

      {/* Board area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-6">
        <div className="flex gap-5 h-full min-w-max">
          {columns.map(col => (
            <Column
              key={col.id}
              column={col}
              tasks={getFilteredTasks(col.id)}
              boardId={activeBoardId}
              dragDrop={dragDrop}
            />
          ))}

          {columns.length === 0 && (
            <div className="flex-1 flex items-center justify-center text-slate-600 flex-col gap-3">
              <svg className="w-16 h-16 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
              </svg>
              <p className="text-lg">No columns yet</p>
              <p className="text-sm">Click "Add Column" to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
