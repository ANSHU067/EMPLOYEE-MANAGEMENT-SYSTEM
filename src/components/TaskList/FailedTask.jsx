import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className='shrink-0 h-full w-75 sm:w-80 p-5 rounded-xl border border-white/10 bg-white/5'>
      <div className='flex justify-between items-center'>
        <h3 className='inline-flex items-center bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs px-3 py-1 rounded'>
          {data.category}
        </h3>
        <h4 className='text-xs text-white/60'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-4 text-lg sm:text-xl font-semibold text-white/95'>{data.taskTitle}</h2>
      <p className='text-sm mt-2 text-white/75'>{data.taskDescription}</p>
      <div className='mt-5'>
        <button className='w-full bg-white/5 border border-white/10 rounded-lg font-medium py-2 px-3 text-xs text-white/60' disabled>
          Failed
        </button>
      </div>
    </div>
  )
}

export default FailedTask