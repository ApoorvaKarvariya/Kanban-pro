import { useRef, useState } from 'react'
import { useKanban } from '../context/KanbanContext'

export function useDragDrop() {
  const { dispatch } = useKanban()
  const dragInfo = useRef(null)
  const [draggingId, setDraggingId] = useState(null)
  const [overColumnId, setOverColumnId] = useState(null)

  function onDragStart(e, taskId, columnId) {
    dragInfo.current = { taskId, columnId }
    setDraggingId(taskId)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', taskId)
  }

  function onDragEnd() {
    dragInfo.current = null
    setDraggingId(null)
    setOverColumnId(null)
  }

  function onColumnDragOver(e, columnId) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setOverColumnId(columnId)
  }

  function onColumnDragLeave() {
    setOverColumnId(null)
  }

  function onColumnDrop(e, toColumnId, tasks) {
    e.preventDefault()
    setOverColumnId(null)
    if (!dragInfo.current) return
    const { taskId, columnId: fromColumnId } = dragInfo.current
    dispatch({
      type: 'MOVE_TASK',
      taskId,
      fromColumnId,
      toColumnId,
      toIndex: tasks.length,
    })
    dragInfo.current = null
    setDraggingId(null)
  }

  function onTaskDrop(e, toColumnId, toIndex, fromTasks) {
    e.preventDefault()
    e.stopPropagation()
    setOverColumnId(null)
    if (!dragInfo.current) return
    const { taskId, columnId: fromColumnId } = dragInfo.current
    dispatch({
      type: 'MOVE_TASK',
      taskId,
      fromColumnId,
      toColumnId,
      toIndex,
    })
    dragInfo.current = null
    setDraggingId(null)
  }

  return { draggingId, overColumnId, onDragStart, onDragEnd, onColumnDragOver, onColumnDragLeave, onColumnDrop, onTaskDrop }
}
