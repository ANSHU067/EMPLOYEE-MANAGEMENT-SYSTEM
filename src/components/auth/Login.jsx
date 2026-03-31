import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('employee')
    const [error, setError] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        setError('')

        const result = handleLogin(email, password, role)
        if (result?.ok) {
            setEmail("")
            setPassword("")
        } else {
            setError(result?.message || 'Invalid credentials')
        }
    }


  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-linear-to-b from-[#0b0b0f] to-[#0f172a] p-6'>
      <div className='w-full max-w-md border border-emerald-700/40 bg-[#0f172a]/50 backdrop-blur rounded-2xl p-8 shadow-xl'>
        <div className='text-center mb-6'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-700/50 bg-emerald-600/10'>
            <span className='w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block'></span>
            <span className='text-xs font-semibold tracking-wide text-emerald-200'>EMPLOYEE MANAGEMENT SYSTEM</span>
          </div>
          <h1 className='mt-3 text-2xl font-semibold tracking-tight'>Entry Portal</h1>
          <p className='mt-1 text-sm text-white/60'>
            {role === 'admin'
              ? 'Sign in to manage employees and tasks.'
              : 'Sign in to manage employee tasks and status.'}
          </p>
        </div>

        <form onSubmit={(e) => submitHandler(e)} className='flex flex-col gap-4'>
          <div className='flex gap-2 bg-white/5 border border-white/10 p-1 rounded-xl'>
            <button
              type='button'
              onClick={() => setRole('employee')}
              className={`flex-1 rounded-lg py-2 px-3 text-sm font-semibold transition-colors ${
                role === 'employee'
                  ? 'bg-white/10 text-white border border-white/10'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Employee
            </button>
            <button
              type='button'
              onClick={() => setRole('admin')}
              className={`flex-1 rounded-lg py-2 px-3 text-sm font-semibold transition-colors ${
                role === 'admin'
                  ? 'bg-white/10 text-white border border-white/10'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='outline-none bg-transparent border border-emerald-700/60 focus:border-emerald-500/80 font-medium text-base py-2 px-4 rounded-xl placeholder:text-gray-400'
            type="email"
            placeholder='Enter your email'
            autoComplete='email'
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className='outline-none bg-transparent border border-emerald-700/60 focus:border-emerald-500/80 font-medium text-base py-2 px-4 rounded-xl placeholder:text-gray-400'
            type="password"
            placeholder='Enter password'
            autoComplete='current-password'
          />
          <button
            className='mt-2 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-base py-2 px-4 w-full rounded-xl'
          >
            Log in
          </button>

          {error ? (
            <p className='text-sm text-rose-200 border border-rose-300/20 bg-rose-500/10 rounded-xl px-3 py-2 text-center'>
              {error}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  )
}

export default Login