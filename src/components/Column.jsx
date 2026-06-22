import React, { useState } from 'react'
import { useKanban } from '../context/KanbanContext'
import TaskCard from './TaskCard'

export default function Column({ column, tasks, boardId, dragDrop }) {
  const { dispatch } = useKanban()
  const [showAddTask, setShowAddTask] = useState(false)
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium', assignee: '', dueDate: '', tags: '' })
  const { draggingId, overColumnId, onDragStart, onDragEnd, onColumnDragOver, onColumnDragLeave, onColumnDrop, onTaskDrop } = dragDrop

  const isDragOver = overColumnId === column.id

  function handleAddTask(e) {
    e.preventDefault()
    if (!newTask.title.trim()) return
    dispatch({
      type: 'ADD_TASK',
      columnId: column.id,
      title: newTask.title.trim(),
      description: newTask.description.trim(),
      priority: newTask.priority,
      assignee: newTask.assignee.trim(),
      dueDate: newTask.dueDate,
      tags: newTask.tags.split(',').map(t => t.trim()).filter(Boolean),
    })
    setNewTask({ title: '', description: '', priority: 'medium', assignee: '', dueDate: '', tags: '' })
    setShowAddTask(false)
  }

  function handleDeleteColumn() {
    if (tasks.length > 0 && !confirm(`Delete "${column.title}" and its ${tasks.length} task(s)?`)) return
    dispatch({ type: 'DELETE_COLUMN', boardId, columnId: column.id })
  }

  return (
    <div
      className={`flex-shrink-0 w-72 flex flex-col rounded-2xl border transition-all duration-200 ${
        isDragOver
          ? 'border-primary-500/60 bg-primary-900/10 shadow-lg shadow-primary-900/20'
          : 'border-slate-700/50 bg-dark-800/50'
      }`}
      onDragOver={e => onColumnDragOver(e, column.id)}
      onDragLeave={onColumnDragLeave}
      onDrop={e => onColumnDrop(e, column.id, tasks)}
    >
      {/* Column header */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: column.color }} />
          <h2 className="text-sm font-semibold text-slate-200">{column.title}</h2>
          <span className="text-xs font-medium text-slate-500 bg-slate-700/60 px-1.5 py-0.5 rounded-full min-w-5 text-center">
            {tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowAddTask(!showAddTask)}
            className="p-1 text-slate-500 hover:text-white rounded-md hover:bg-slate-700 transition-colors"
            title="Add task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <button
            onClick={handleDeleteColumn}
            className="p-1 text-slate-600 hover:text-red-400 rounded-md hover:bg-red-500/10 transition-colors"
            title="Delete column"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tasks list */}
      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-2 min-h-24">
        {tasks.map((task, idx) => (
          <div
            key={task.id}
            className="relative"
            onDragOver={e => { e.preventDefault(); e.stopPropagation() }}
            onDrop={e => onTaskDrop(e, column.id, idx, tasks)}
          >
            <TaskCard
              task={task}
              columnId={column.id}
              isDragging={draggingId === task.id}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          </div>
        ))}

        {tasks.length === 0 && !isDragOver && (
          <div className="flex flex-col items-center justify-center h-24 text-slate-600 text-sm border-2 border-dashed border-slate-700/50 rounded-xl">
            <svg className="w-8 h-8 mb-1 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            Drop tasks here
          </div>
        )}

        {isDragOver && (
          <div className="h-20 border-2 border-dashed border-primary-500/50 rounded-xl bg-primary-500/5 flex items-center justify-center text-primary-400 text-sm animate-pulse">
            Drop here
          </div>
        )}
      </div>

      {/* Add task form */}
      {showAddTask && (
        <form onSubmit={handleAddTask} className="p-3 border-t border-slate-700/50 space-y-2 animate-slide-in">
          <input
            autoFocus
            className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500"
            placeholder="Task title *"
            value={newTask.title}
            onChange={e => setNewTask(f => ({ ...f, title: e.target.value }))}
          />
          <textarea
            rows={2}
            className="w-full bg-dark-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 resize-none"
            placeholder="Description (optional)"
            value={newTask.description}
            onChange={e => setNewTask(f => ({ ...f, description: e.target.value }))}
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              className="bg-dark-900 border border-slate-600 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
              value={newTask.priority}
              onChange={e => setNewTask(f => ({ ...f, priority: e.target.value }))}
            >
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
            <input
              className="bg-dark-900 border border-slate-600 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
              placeholder="Assignee"
              value={newTask.assignee}
              onChange={e => setNewTask(f => ({ ...f, assignee: e.target.value }))}
            />
            <input
              type="date"
              className="bg-dark-900 border border-slate-600 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:border-primary-500"
              value={newTask.dueDate}
              onChange={e => setNewTask(f => ({ ...f, dueDate: e.target.value }))}
            />
            <input
              className="bg-dark-900 border border-slate-600 rounded-lg px-2 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500"
              placeholder="tag1, tag2"
              value={newTask.tags}
              onChange={e => setNewTask(f => ({ ...f, tags: e.target.value }))}
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-sm py-2 rounded-lg transition-colors font-medium">
              Add Task
            </button>
            <button type="button" onClick={() => setShowAddTask(false)} className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm py-2 rounded-lg transition-colors">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
