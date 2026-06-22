import React, { useState } from 'react'
import { PRIORITY_CONFIG, getTagColor, formatDate, isOverdue, getAvatarColor, getInitials } from '../utils/helpers'
import TaskModal from './TaskModal'

export default function TaskCard({ task, columnId, isDragging, onDragStart, onDragEnd, onDragOver, onDrop }) {
  const [showModal, setShowModal] = useState(false)
  const p = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium

  return (
    <>
      <div
        draggable
        onDragStart={e => onDragStart(e, task.id, columnId)}
        onDragEnd={onDragEnd}
        onDragOver={e => { e.preventDefault(); e.stopPropagation(); onDragOver?.(e) }}
        onDrop={e => { e.stopPropagation(); onDrop?.(e) }}
        onClick={() => setShowModal(true)}
        className={`
          bg-dark-700/80 border border-slate-700/50 rounded-xl p-4 cursor-grab active:cursor-grabbing
          hover:border-slate-600 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5
          transition-all duration-200 group select-none animate-fade-in
          ${isDragging ? 'opacity-40 scale-95 rotate-1 border-primary-500/50' : ''}
        `}
      >
        {/* Priority + Tags row */}
        <div className="flex items-center gap-1.5 mb-3 flex-wrap">
          <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${p.bg} ${p.color} ${p.border}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
            {p.label}
          </span>
          {task.tags.slice(0, 2).map(tag => (
            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full border ${getTagColor(tag)}`}>
              {tag}
            </span>
          ))}
          {task.tags.length > 2 && (
            <span className="text-xs text-slate-500">+{task.tags.length - 2}</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm font-medium text-slate-100 leading-snug mb-2 group-hover:text-white transition-colors line-clamp-2">
          {task.title}
        </h3>

        {/* Description */}
        {task.description && (
          <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{task.description}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700/50">
          <div className="flex items-center gap-2">
            {/* Assignee avatar */}
            {task.assignee && (
              <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${getAvatarColor(task.assignee)}`}
                title={task.assignee}>
                {getInitials(task.assignee)}
              </div>
            )}
            {/* Comments */}
            {task.comments > 0 && (
              <div className="flex items-center gap-1 text-slate-500 text-xs">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                {task.comments}
              </div>
            )}
          </div>

          {/* Due date */}
          {task.dueDate && (
            <div className={`flex items-center gap-1 text-xs ${isOverdue(task.dueDate) ? 'text-red-400' : 'text-slate-500'}`}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(task.dueDate)}
            </div>
          )}
        </div>

        {/* Drag handle hint */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="9" cy="7" r="1.5" /><circle cx="15" cy="7" r="1.5" />
            <circle cx="9" cy="12" r="1.5" /><circle cx="15" cy="12" r="1.5" />
            <circle cx="9" cy="17" r="1.5" /><circle cx="15" cy="17" r="1.5" />
          </svg>
        </div>
      </div>

      {showModal && (
        <TaskModal task={task} columnId={columnId} onClose={() => setShowModal(false)} />
      )}
    </>
  )
}
