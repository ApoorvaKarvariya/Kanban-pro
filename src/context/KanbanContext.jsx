import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEY = 'kanban-pro-data'

const initialData = {
  boards: [
    { id: 'board-1', title: 'Product Roadmap', color: '#6366f1', createdAt: new Date().toISOString() },
    { id: 'board-2', title: 'Sprint Planning', color: '#ec4899', createdAt: new Date().toISOString() },
  ],
  activeBoardId: 'board-1',
  columns: {
    'board-1': [
      { id: 'col-1', title: 'Backlog', color: '#64748b' },
      { id: 'col-2', title: 'In Progress', color: '#6366f1' },
      { id: 'col-3', title: 'In Review', color: '#f59e0b' },
      { id: 'col-4', title: 'Done', color: '#22c55e' },
    ],
    'board-2': [
      { id: 'col-5', title: 'Todo', color: '#64748b' },
      { id: 'col-6', title: 'Active', color: '#ec4899' },
      { id: 'col-7', title: 'Completed', color: '#22c55e' },
    ],
  },
  tasks: {
    'col-1': [
      {
        id: 'task-1', title: 'Design new landing page', description: 'Create wireframes and high-fidelity mockups for the marketing site redesign.',
        priority: 'high', tags: ['design', 'ui/ux'], assignee: 'Apoorva', dueDate: '2025-02-15', createdAt: new Date().toISOString(), comments: 3,
      },
      {
        id: 'task-2', title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment.',
        priority: 'medium', tags: ['devops'], assignee: 'Rahul', dueDate: '2025-02-20', createdAt: new Date().toISOString(), comments: 1,
      },
      {
        id: 'task-3', title: 'Write unit tests for auth module', description: 'Achieve 90%+ test coverage for authentication flows.',
        priority: 'low', tags: ['testing'], assignee: 'Priya', dueDate: '2025-03-01', createdAt: new Date().toISOString(), comments: 0,
      },
    ],
    'col-2': [
      {
        id: 'task-4', title: 'Implement JWT authentication', description: 'Add refresh token rotation and secure cookie handling.',
        priority: 'high', tags: ['backend', 'security'], assignee: 'Apoorva', dueDate: '2025-02-10', createdAt: new Date().toISOString(), comments: 5,
      },
      {
        id: 'task-5', title: 'Dashboard analytics charts', description: 'Integrate recharts for user activity and revenue metrics.',
        priority: 'medium', tags: ['frontend', 'charts'], assignee: 'Rahul', dueDate: '2025-02-18', createdAt: new Date().toISOString(), comments: 2,
      },
    ],
    'col-3': [
      {
        id: 'task-6', title: 'API rate limiting', description: 'Implement rate limiting on all public endpoints using Redis.',
        priority: 'high', tags: ['backend', 'performance'], assignee: 'Priya', dueDate: '2025-02-08', createdAt: new Date().toISOString(), comments: 7,
      },
    ],
    'col-4': [
      {
        id: 'task-7', title: 'Database schema design', description: 'Finalized PostgreSQL schema with all relations and indexes.',
        priority: 'medium', tags: ['database'], assignee: 'Apoorva', dueDate: '2025-01-30', createdAt: new Date().toISOString(), comments: 4,
      },
      {
        id: 'task-8', title: 'Set up project repository', description: 'Initialize monorepo with proper folder structure.',
        priority: 'low', tags: ['setup'], assignee: 'Rahul', dueDate: '2025-01-25', createdAt: new Date().toISOString(), comments: 0,
      },
    ],
    'col-5': [
      {
        id: 'task-9', title: 'User story mapping session', description: 'Workshop with stakeholders to define sprint goals.',
        priority: 'high', tags: ['planning'], assignee: 'Apoorva', dueDate: '2025-02-12', createdAt: new Date().toISOString(), comments: 2,
      },
    ],
    'col-6': [
      {
        id: 'task-10', title: 'Mobile responsive fixes', description: 'Fix layout issues on screens below 768px.',
        priority: 'medium', tags: ['frontend', 'css'], assignee: 'Priya', dueDate: '2025-02-14', createdAt: new Date().toISOString(), comments: 3,
      },
    ],
    'col-7': [
      {
        id: 'task-11', title: 'Sprint retrospective notes', description: 'Document action items from last sprint review.',
        priority: 'low', tags: ['documentation'], assignee: 'Rahul', dueDate: '2025-02-05', createdAt: new Date().toISOString(), comments: 1,
      },
    ],
  },
}

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialData
  } catch {
    return initialData
  }
}

function kanbanReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_BOARD':
      return { ...state, activeBoardId: action.boardId }

    case 'ADD_BOARD': {
      const newBoard = { id: uuidv4(), title: action.title, color: action.color, createdAt: new Date().toISOString() }
      const defaultCols = [
        { id: uuidv4(), title: 'Backlog', color: '#64748b' },
        { id: uuidv4(), title: 'In Progress', color: '#6366f1' },
        { id: uuidv4(), title: 'Done', color: '#22c55e' },
      ]
      const newTasks = {}
      defaultCols.forEach(c => { newTasks[c.id] = [] })
      return {
        ...state,
        boards: [...state.boards, newBoard],
        activeBoardId: newBoard.id,
        columns: { ...state.columns, [newBoard.id]: defaultCols },
        tasks: { ...state.tasks, ...newTasks },
      }
    }

    case 'DELETE_BOARD': {
      const remainingBoards = state.boards.filter(b => b.id !== action.boardId)
      const newColumns = { ...state.columns }
      const newTasks = { ...state.tasks }
      const cols = state.columns[action.boardId] || []
      delete newColumns[action.boardId]
      cols.forEach(c => delete newTasks[c.id])
      return {
        ...state,
        boards: remainingBoards,
        activeBoardId: remainingBoards[0]?.id || null,
        columns: newColumns,
        tasks: newTasks,
      }
    }

    case 'ADD_COLUMN': {
      const newCol = { id: uuidv4(), title: action.title, color: action.color || '#64748b' }
      return {
        ...state,
        columns: { ...state.columns, [action.boardId]: [...(state.columns[action.boardId] || []), newCol] },
        tasks: { ...state.tasks, [newCol.id]: [] },
      }
    }

    case 'DELETE_COLUMN': {
      const newTasks = { ...state.tasks }
      delete newTasks[action.columnId]
      return {
        ...state,
        columns: { ...state.columns, [action.boardId]: (state.columns[action.boardId] || []).filter(c => c.id !== action.columnId) },
        tasks: newTasks,
      }
    }

    case 'ADD_TASK': {
      const newTask = {
        id: uuidv4(),
        title: action.title,
        description: action.description || '',
        priority: action.priority || 'medium',
        tags: action.tags || [],
        assignee: action.assignee || '',
        dueDate: action.dueDate || '',
        createdAt: new Date().toISOString(),
        comments: 0,
      }
      return {
        ...state,
        tasks: { ...state.tasks, [action.columnId]: [...(state.tasks[action.columnId] || []), newTask] },
      }
    }

    case 'UPDATE_TASK': {
      const updatedTasks = { ...state.tasks }
      updatedTasks[action.columnId] = updatedTasks[action.columnId].map(t =>
        t.id === action.taskId ? { ...t, ...action.updates } : t
      )
      return { ...state, tasks: updatedTasks }
    }

    case 'DELETE_TASK': {
      return {
        ...state,
        tasks: { ...state.tasks, [action.columnId]: (state.tasks[action.columnId] || []).filter(t => t.id !== action.taskId) },
      }
    }

    case 'MOVE_TASK': {
      const { taskId, fromColumnId, toColumnId, toIndex } = action
      if (fromColumnId === toColumnId) {
        const col = [...(state.tasks[fromColumnId] || [])]
        const fromIndex = col.findIndex(t => t.id === taskId)
        const [moved] = col.splice(fromIndex, 1)
        col.splice(toIndex, 0, moved)
        return { ...state, tasks: { ...state.tasks, [fromColumnId]: col } }
      }
      const fromCol = [...(state.tasks[fromColumnId] || [])]
      const toCol = [...(state.tasks[toColumnId] || [])]
      const fromIndex = fromCol.findIndex(t => t.id === taskId)
      const [moved] = fromCol.splice(fromIndex, 1)
      toCol.splice(toIndex, 0, moved)
      return { ...state, tasks: { ...state.tasks, [fromColumnId]: fromCol, [toColumnId]: toCol } }
    }

    default:
      return state
  }
}

const KanbanContext = createContext(null)

export function KanbanProvider({ children }) {
  const [state, dispatch] = useReducer(kanbanReducer, null, loadFromStorage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  return (
    <KanbanContext.Provider value={{ state, dispatch }}>
      {children}
    </KanbanContext.Provider>
  )
}

export function useKanban() {
  const ctx = useContext(KanbanContext)
  if (!ctx) throw new Error('useKanban must be used within KanbanProvider')
  return ctx
}
