import React, { useContext, useState } from 'react'
import Login from './components/auth/Login'
import EmployeDashboard from './components/Dashboard/EmployeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthContext'
import { getLocalStorage } from './utils/Localstorage'

const App = () => {

  const [user, setUser] = useState(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (!loggedInUser) return null

    try {
      const userData = JSON.parse(loggedInUser)
      return userData?.role ?? null
    } catch {
      return null
    }
  })
  const [loggedInEmployeeId, setLoggedInEmployeeId] = useState(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (!loggedInUser) return null

    try {
      const userData = JSON.parse(loggedInUser)
      return userData?.data?.id ?? null
    } catch {
      return null
    }
  })
  const [userData] = useContext(AuthContext)

  const employeeData = user === 'employee'
    ? userData?.find((e) => e.id === loggedInEmployeeId) ?? null
    : null


  const handleLogin = (email, password, selectedRole) => {
    const normalizedEmail = (email ?? '').trim().toLowerCase()
    const normalizedPassword = (password ?? '').trim()

    if (selectedRole === 'admin') {
      const { admin } = getLocalStorage()
      const admins = Array.isArray(admin) ? admin : []

      const matchedAdmin = admins.find((a) => {
        const aEmail = (a?.email ?? '').trim().toLowerCase()
        const aPassword = (a?.password ?? '').trim()
        return aEmail === normalizedEmail && aPassword === normalizedPassword
      })

      if (matchedAdmin) {
        setUser('admin')
        setLoggedInEmployeeId(null)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
        return { ok: true }
      }
      return { ok: false, message: 'Invalid admin credentials' }
    }

    // Helpful UX: if user typed admin creds while on "Employee" role.
    const { admin } = getLocalStorage()
    const admins = Array.isArray(admin) ? admin : []
    const looksLikeAdmin = admins.some((a) => {
      const aEmail = (a?.email ?? '').trim().toLowerCase()
      const aPassword = (a?.password ?? '').trim()
      return aEmail === normalizedEmail && aPassword === normalizedPassword
    })
    if (looksLikeAdmin) {
      return { ok: false, message: 'Switch to Admin role to log in with these credentials.' }
    }

    const employee = userData?.find((e) => {
      const empEmail = (e.email ?? '').trim().toLowerCase()
      const empPassword = (e.password ?? '').trim()
      return empEmail === normalizedEmail && empPassword === normalizedPassword
    })
    if (employee) {
      setUser('employee')
      setLoggedInEmployeeId(employee.id)
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      return { ok: true }
    }

    return { ok: false, message: 'Invalid employee credentials' }
  }



  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard changeUser={setUser} /> : null}
      {user == 'employee' && employeeData ? <EmployeDashboard changeUser={setUser} data={employeeData} /> : null}
    </>
  )
}

export default App