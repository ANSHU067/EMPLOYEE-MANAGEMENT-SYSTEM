import React, { useState } from 'react'
import { AuthContext } from './AuthContext'
import { getLocalStorage } from '../utils/Localstorage'

const AuthProvider = ({ children }) => {
    // localStorage.clear()

    const [userData, setUserData] = useState(() => {
        const {employees} = getLocalStorage()
        return employees
    })
    
    

    return (
        <div>
            <AuthContext.Provider value={[userData,setUserData]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider