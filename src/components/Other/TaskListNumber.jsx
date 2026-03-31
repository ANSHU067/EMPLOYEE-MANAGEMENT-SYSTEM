import React from 'react'
const TaskListNumber = ({data})=>{
    return(
        <div className='w-full flex flex-wrap items-stretch justify-between gap-3'>
            <div className='flex-1 min-w-170px py-4 px-5 border border-white/10 bg-white/5 rounded-xl'>
                <h2 className='text-3xl font-semibold text-rose-300'>{data?.taskCounts?.newTask || 0}</h2>
                <h3 className='text-sm text-white/70 mt-1'>New tasks</h3>
            </div>
            <div className='flex-1 min-w-170px py-4 px-5 border border-white/10 bg-white/5 rounded-xl'>
                <h2 className='text-3xl font-semibold text-sky-300'>{data?.taskCounts?.active || 0}</h2>
                <h3 className='text-sm text-white/70 mt-1'>Active</h3>
            </div>
            <div className='flex-1 min-w-170px py-4 px-5 border border-white/10 bg-white/5 rounded-xl'>
                <h2 className='text-3xl font-semibold text-emerald-300'>{data?.taskCounts?.completed || 0}</h2>
                <h3 className='text-sm text-white/70 mt-1'>Completed</h3>
            </div>
            <div className='flex-1 min-w-170px py-4 px-5 border border-white/10 bg-white/5 rounded-xl'>
                <h2 className='text-3xl font-semibold text-amber-300'>{data?.taskCounts?.failed || 0}</h2>
                <h3 className='text-sm text-white/70 mt-1'>Failed</h3>
            </div>
        </div>
    )
}
export default TaskListNumber