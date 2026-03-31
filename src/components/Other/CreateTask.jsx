import React, { useContext, useMemo, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { updateLocalStorage } from '../../utils/Localstorage'

const CreateTask = ({ assignedEmployeeId, setAssignedEmployeeId }) => {
    const [userData, setUserData] = useContext(AuthContext)

    const employeeOptions = useMemo(() => {
        if (!Array.isArray(userData)) return []
        return userData.map((e) => ({
            id: e.id,
            label: `${e.firstName} (${e.email})`,
        }))
    }, [userData])

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [category, setCategory] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()

        if (!Array.isArray(userData)) return
        if (!assignedEmployeeId) {
            alert('Select an employee')
            return
        }

        const assignedEmployee = userData.find((elem) => elem.id === assignedEmployeeId)
        if (!assignedEmployee) {
            alert('Employee not found')
            return
        }

        const task = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            active: false,
            newTask: true,
            failed: false,
            completed: false,
        }

        setUserData((prev) => {
            const updatedEmployees = prev.map((elem) => {
                if (elem.id === assignedEmployeeId) {
                    return {
                        ...elem,
                        tasks: [...elem.tasks, task],
                        taskCounts: {
                            ...elem.taskCounts,
                            newTask: elem.taskCounts.newTask + 1,
                        },
                    }
                }
                return elem
            })

            updateLocalStorage(updatedEmployees)
            return updatedEmployees
        })

        setTaskTitle('')
        setCategory('')
        setTaskDate('')
        setTaskDescription('')
    }

    return (
        <div className='p-5 mt-5 rounded-2xl bg-white/5 border border-white/10'>
            <form
                onSubmit={submitHandler}
                className='flex flex-wrap w-full items-start justify-between gap-6'
            >
                <div className='w-full lg:w-1/2'>
                    <div className='flex flex-col gap-4'>
                        <div>
                            <h3 className='text-sm text-white/70 mb-0.5'>Task Title</h3>
                            <input
                                value={taskTitle}
                                onChange={(e) => setTaskTitle(e.target.value)}
                                className='text-sm py-2 px-3 w-full rounded-xl outline-none bg-transparent border border-white/15 focus:border-emerald-500/60'
                                type='text'
                                placeholder='e.g. Revamp dashboard UI'
                                required
                            />
                        </div>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                            <div>
                                <h3 className='text-sm text-white/70 mb-0.5'>Date</h3>
                                <input
                                    value={taskDate}
                                    onChange={(e) => setTaskDate(e.target.value)}
                                    className='text-sm py-2 px-3 w-full rounded-xl outline-none bg-transparent border border-white/15 focus:border-emerald-500/60'
                                    type='date'
                                    required
                                />
                            </div>

                            <div>
                                <h3 className='text-sm text-white/70 mb-0.5'>Assign To</h3>
                                <select
                                    value={assignedEmployeeId ?? ''}
                                    onChange={(e) => setAssignedEmployeeId(Number(e.target.value))}
                                    className='text-sm py-2 px-3 w-full rounded-xl outline-none bg-transparent border border-white/15 focus:border-emerald-500/60'
                                >
                                    <option value='' disabled>
                                        Select employee
                                    </option>
                                    {employeeOptions.map((opt) => (
                                        <option key={opt.id} value={opt.id}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <h3 className='text-sm text-white/70 mb-0.5'>Category</h3>
                            <input
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className='text-sm py-2 px-3 w-full rounded-xl outline-none bg-transparent border border-white/15 focus:border-emerald-500/60'
                                type='text'
                                placeholder='design, dev, support, etc'
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className='w-full lg:w-2/5 flex flex-col items-start'>
                    <div className='w-full'>
                        <h3 className='text-sm text-white/70 mb-0.5'>Description</h3>
                        <textarea
                            value={taskDescription}
                            onChange={(e) => setTaskDescription(e.target.value)}
                            className='w-full h-44 text-sm py-3 px-3 rounded-xl outline-none bg-transparent border border-white/15 focus:border-emerald-500/60'
                            name=''
                            id=''
                            placeholder='Task details...'
                            required
                        />
                    </div>

                    <button
                        className='bg-emerald-600 hover:bg-emerald-700 mt-4 py-3 w-full rounded-xl text-sm font-semibold border border-emerald-400/20'
                    >
                        Create Task
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask