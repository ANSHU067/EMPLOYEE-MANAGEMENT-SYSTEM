import React from 'react'
import { updateLocalStorage } from '../../utils/Localstorage'

const AcceptTask = ({ data, setUserData, employeeData, taskIndex }) => {

    const handleComplete = () => {
        setUserData((prev) => {
            const updatedEmployees = prev.map((emp) => {
                if (emp.id !== employeeData.id) return emp

                const taskToUpdate = emp.tasks[taskIndex]
                const wasNewTask = Boolean(taskToUpdate?.newTask)

                const updatedTasks = emp.tasks.map((task, idx) => {
                    if (idx !== taskIndex) return task
                    return { ...task, active: false, completed: true, newTask: false, failed: false }
                })

                return {
                    ...emp,
                    tasks: updatedTasks,
                    taskCounts: {
                        ...emp.taskCounts,
                        active: Math.max(0, emp.taskCounts.active - 1),
                        newTask: Math.max(0, emp.taskCounts.newTask - (wasNewTask ? 1 : 0)),
                        completed: emp.taskCounts.completed + 1,
                    },
                }
            })

            updateLocalStorage(updatedEmployees)
            return updatedEmployees
        })
    }

    const handleFail = () => {
        setUserData((prev) => {
            const updatedEmployees = prev.map((emp) => {
                if (emp.id !== employeeData.id) return emp

                const taskToUpdate = emp.tasks[taskIndex]
                const wasNewTask = Boolean(taskToUpdate?.newTask)

                const updatedTasks = emp.tasks.map((task, idx) => {
                    if (idx !== taskIndex) return task
                    return { ...task, active: false, failed: true, newTask: false, completed: false }
                })

                return {
                    ...emp,
                    tasks: updatedTasks,
                    taskCounts: {
                        ...emp.taskCounts,
                        active: Math.max(0, emp.taskCounts.active - 1),
                        newTask: Math.max(0, emp.taskCounts.newTask - (wasNewTask ? 1 : 0)),
                        failed: emp.taskCounts.failed + 1,
                    },
                }
            })

            updateLocalStorage(updatedEmployees)
            return updatedEmployees
        })
    }

  return (
    <div className='shrink-0 h-full w-75 sm:w-80 p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/7 transition-colors'>
      <div className='flex justify-between items-center'>
        <h3 className='inline-flex items-center bg-red-500/10 border border-red-400/30 text-red-200 text-xs px-3 py-1 rounded'>
          {data.category}
        </h3>
        <h4 className='text-xs text-white/60'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-4 text-lg sm:text-xl font-semibold text-white/95'>{data.taskTitle}</h2>
      <p className='text-sm mt-2 text-white/75'>{data.taskDescription}</p>
      <div className='flex justify-between gap-3 mt-5'>
        <button
          onClick={handleComplete}
          className='flex-1 bg-emerald-600/90 hover:bg-emerald-600 text-xs font-medium py-2 px-3 rounded-lg border border-emerald-300/20'
        >
          Mark as Completed
        </button>
        <button
          onClick={handleFail}
          className='flex-1 bg-rose-600/90 hover:bg-rose-600 text-xs font-medium py-2 px-3 rounded-lg border border-rose-300/20'
        >
          Mark as Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask