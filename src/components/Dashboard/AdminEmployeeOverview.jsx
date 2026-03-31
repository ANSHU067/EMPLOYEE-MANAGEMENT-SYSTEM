import React from 'react'

const statusMeta = {
    newTask: {
        title: 'New',
        pill: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
        accentDot: 'bg-rose-400',
        accentBorder: 'border-rose-400/35',
    },
    active: {
        title: 'Active',
        pill: 'border-sky-400/20 bg-sky-400/10 text-sky-200',
        accentDot: 'bg-sky-400',
        accentBorder: 'border-sky-400/35',
    },
    completed: {
        title: 'Completed',
        pill: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
        accentDot: 'bg-emerald-400',
        accentBorder: 'border-emerald-400/35',
    },
    failed: {
        title: 'Failed',
        pill: 'border-amber-400/20 bg-amber-400/10 text-amber-200',
        accentDot: 'bg-amber-400',
        accentBorder: 'border-amber-400/35',
    },
}

const TaskRow = ({ task, statusKey }) => {
    const meta = statusMeta[statusKey] ?? statusMeta.newTask
    return (
        <div
            className={`px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/7 transition-colors transform hover:-translate-y-0.5 border-l-2 ${meta.accentBorder}`}
        >
            <div className='flex items-start justify-between gap-3'>
                <div className='min-w-0 flex-1'>
                    <div className='flex items-center gap-2 mb-1'>
                        <span className={`w-2 h-2 rounded-full ${meta.accentDot}`} aria-hidden='true' />
                        <p className='text-xs text-white/60 truncate'>{task.taskDate}</p>
                    </div>
                    <h4 className='text-sm font-semibold text-white/90 truncate'>{task.taskTitle}</h4>
                    <p className='text-xs text-white/70 mt-1 line-clamp-2'>{task.taskDescription}</p>
                </div>
                {task.category ? (
                    <span className='shrink-0 text-xs px-2 py-1 rounded-lg border border-white/15 bg-white/5 text-white/70'>
                        {task.category}
                    </span>
                ) : null}
            </div>
        </div>
    )
}

const AdminEmployeeOverview = ({ employees, selectedEmployeeId, onSelectEmployee }) => {
    const selected = Array.isArray(employees)
        ? employees.find((e) => e.id === selectedEmployeeId) ?? null
        : null

    const getTasks = (key) => {
        if (!selected) return []
        return (selected.tasks ?? []).filter((t) => Boolean(t[key]))
    }

    return (
        <div className='mt-5'>
            <div className='flex flex-wrap gap-3'>
                {(employees ?? []).map((emp) => {
                    const isActive = emp.id === selectedEmployeeId
                    return (
                        <button
                            key={emp.id}
                            type='button'
                            onClick={() => onSelectEmployee(emp.id)}
                            className={`text-left rounded-2xl border p-4 transition-colors ${
                                isActive
                                    ? 'border-emerald-400/35 bg-emerald-400/10'
                                    : 'border-white/10 bg-white/5 hover:bg-white/7'
                            }`}
                        >
                            <div className='flex items-center justify-between gap-3'>
                                <div className='min-w-0'>
                                    <div className='text-sm font-semibold text-white/90 truncate'>
                                        {emp.firstName}
                                    </div>
                                    <div className='text-xs text-white/60 truncate'>{emp.email}</div>
                                </div>
                                <div className='shrink-0 text-xs text-white/50'>
                                    #{emp.id}
                                </div>
                            </div>

                            <div className='flex flex-wrap gap-2 mt-3'>
                                <span className={`text-xs px-2 py-1 rounded-lg border ${statusMeta.newTask.pill}`}>
                                    New: {emp.taskCounts?.newTask ?? 0}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-lg border ${statusMeta.active.pill}`}>
                                    Active: {emp.taskCounts?.active ?? 0}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-lg border ${statusMeta.completed.pill}`}>
                                    Completed: {emp.taskCounts?.completed ?? 0}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-lg border ${statusMeta.failed.pill}`}>
                                    Failed: {emp.taskCounts?.failed ?? 0}
                                </span>
                            </div>
                        </button>
                    )
                })}
            </div>

            {selected ? (
                <div className='mt-5 bg-white/5 border border-white/10 rounded-2xl p-4'>
                    <div className='flex items-end justify-between gap-3'>
                        <div>
                            <h3 className='text-lg font-semibold text-white/90'>{selected.firstName}</h3>
                            <p className='text-sm text-white/60'>{selected.email}</p>
                        </div>
                        <div className='text-xs text-white/50'>
                            New/Active/Completed/Failed tasks
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-4 gap-3 mt-4'>
                        {Object.entries(statusMeta).map(([key, meta]) => {
                            const tasks = getTasks(key)
                            return (
                                <div
                                    key={key}
                                    className={`rounded-2xl border border-white/10 bg-white/5 p-3`}
                                >
                                    <div className='flex items-center justify-between gap-3'>
                                        <h4 className='text-sm font-semibold text-white/90'>
                                            {meta.title}
                                        </h4>
                                        <span className={`text-xs px-2 py-1 rounded-lg border ${meta.pill}`}>
                                            {tasks.length}
                                        </span>
                                    </div>
                                    <div className='mt-3 flex flex-col gap-2 max-h-105 overflow-auto pr-1'>
                                        {tasks.length ? (
                                            tasks.map((t, i) => (
                                                <TaskRow
                                                    key={`${key}-${t.taskTitle}-${i}`}
                                                    task={t}
                                                    statusKey={key}
                                                />
                                            ))
                                        ) : (
                                            <div className='text-sm text-white/50 rounded-xl border border-white/10 bg-white/5 p-3'>
                                                No tasks in {meta.title}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            ) : (
                <div className='mt-5 text-sm text-white/60'>
                    Select an employee to view their tasks.
                </div>
            )}
        </div>
    )
}

export default AdminEmployeeOverview

