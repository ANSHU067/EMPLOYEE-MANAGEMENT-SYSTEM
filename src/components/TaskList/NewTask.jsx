import React from 'react'
import { updateLocalStorage } from '../../utils/Localstorage'

const NewTask = ({ data, setUserData, employeeData, taskIndex }) => {

    const handleAccept = () => {
        setUserData((prev) => {
            const updatedEmployees = prev.map((emp) => {
                if (emp.id !== employeeData.id) return emp

                const updatedTasks = emp.tasks.map((task, idx) => {
                    if (idx !== taskIndex) return task
                    return { ...task, newTask: false, active: true }
                })

                return {
                    ...emp,
                    tasks: updatedTasks,
                    taskCounts: {
                        ...emp.taskCounts,
                        newTask: Math.max(0, emp.taskCounts.newTask - 1),
                        active: emp.taskCounts.active + 1,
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
                <h3 className='inline-flex items-center bg-emerald-500/10 border border-emerald-400/30 text-emerald-200 text-xs px-3 py-1 rounded'>
                    {data.category}
                </h3>
                <h4 className='text-xs text-white/60'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-4 text-lg sm:text-xl font-semibold text-white/95'>{data.taskTitle}</h2>
            <p className='text-sm mt-2 text-white/75'>{data.taskDescription}</p>
            <div className='mt-5'>
                <button
                    onClick={handleAccept}
                    className='w-full bg-emerald-600/90 hover:bg-emerald-600 text-sm font-medium py-2 px-3 rounded-lg border border-emerald-300/20'
                >
                    Accept Task
                </button>
            </div>
        </div>
    )
}

export default NewTask