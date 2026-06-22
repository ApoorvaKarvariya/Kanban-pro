import React, { useState } from 'react'
import { KanbanProvider } from './context/KanbanContext'
import Sidebar from './components/Sidebar'
import Board from './components/Board'

function AppLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  return (
    <div className="h-screen flex overflow-hidden bg-dark-900">
      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-50 lg:z-auto
        transform transition-transform duration-300
        ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Sidebar onClose={() => setMobileSidebarOpen(false)} />
      </div>

      {/* Main */}
      <main className="flex-1 overflow-hidden flex flex-col">
        <Board />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <KanbanProvider>
      <AppLayout />
    </KanbanProvider>
  )
}
