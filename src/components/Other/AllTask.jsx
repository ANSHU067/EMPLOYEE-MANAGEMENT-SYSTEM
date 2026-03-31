import React from 'react'

const Alltask = () => {
  return (
    <div className='bg-white/5 border border-white/10 p-5 mt-5 h-60 overflow-auto rounded-2xl'>

      {/* Task 1 */}
      <div className='py-3 px-4 flex justify-between items-center rounded-lg border border-white/10 bg-white/5 mb-3'>
        <div>
          <h2 className='font-semibold text-white/90'>Groceries</h2>
          <h3 className='text-sm text-white/70'>Buy Vegetables</h3>
        </div>
        <h4 className='px-3 py-1 rounded text-xs border border-amber-400/20 bg-amber-400/10 text-amber-200'>Pending</h4>
      </div>

      {/* Task 2 */}
      <div className='py-3 px-4 flex justify-between items-center rounded-lg border border-white/10 bg-white/5 mb-3'>
        <div>
          <h2 className='font-semibold text-white/90'>Gym</h2>
          <h3 className='text-sm text-white/70'>Shoulder Workout</h3>
        </div>
        <h4 className='px-3 py-1 rounded text-xs border border-sky-400/20 bg-sky-400/10 text-sky-200'>In Process</h4>
      </div>

      {/* Task 3 */}
      <div className='py-3 px-4 flex justify-between items-center rounded-lg border border-white/10 bg-white/5 mb-3'>
        <div>
          <h2 className='font-semibold text-white/90'>College</h2>
          <h3 className='text-sm text-white/70'>Submit Assignment</h3>
        </div>
        <h4 className='px-3 py-1 rounded text-xs border border-emerald-400/20 bg-emerald-400/10 text-emerald-200'>Done</h4>
      </div>

      {/* Task 4 */}
      <div className='py-3 px-4 flex justify-between items-center rounded-lg border border-white/10 bg-white/5 mb-3'>
        <div>
          <h2 className='font-semibold text-white/90'>Project</h2>
          <h3 className='text-sm text-white/70'>Design Dashboard UI</h3>
        </div>
        <h4 className='px-3 py-1 rounded text-xs border border-fuchsia-400/20 bg-fuchsia-400/10 text-fuchsia-200'>Pending</h4>
      </div>

      {/* Task 5 */}
      <div className='py-3 px-4 flex justify-between items-center rounded-lg border border-white/10 bg-white/5 mb-3'>
        <div>
          <h2 className='font-semibold text-white/90'>Home</h2>
          <h3 className='text-sm text-white/70'>Clean Room</h3>
        </div>
        <h4 className='px-3 py-1 rounded text-xs border border-rose-400/20 bg-rose-400/10 text-rose-200'>In Process</h4>
      </div>

      {/* Task 6 */}
      <div className='py-3 px-4 flex justify-between items-center rounded-lg border border-white/10 bg-white/5 mb-3'>
        <div>
          <h2 className='font-semibold text-white/90'>Study</h2>
          <h3 className='text-sm text-white/70'>Practice DSA</h3>
        </div>
        <h4 className='px-3 py-1 rounded text-xs border border-indigo-400/20 bg-indigo-400/10 text-indigo-200'>Pending</h4>
      </div>

    </div>
  )
}

export default Alltask