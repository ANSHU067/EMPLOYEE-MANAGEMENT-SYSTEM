import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import Header from '../Other/Header'
import CreateTask from '../Other/CreateTask'
import AdminEmployeeOverview from './AdminEmployeeOverview'

const AdminDashboard = (props) => {
    const [employees] = useContext(AuthContext)
    const [selectedEmployeeId, setSelectedEmployeeId] = useState(null)
    const effectiveSelectedEmployeeId = selectedEmployeeId ?? (Array.isArray(employees) ? employees[0]?.id : null)

    return (
        <div className='min-h-screen w-full bg-[#0b0b0f] p-6 sm:p-10'>
            <div className='max-w-7xl mx-auto'>
                <Header changeUser={props.changeUser} />
                <CreateTask
                    assignedEmployeeId={effectiveSelectedEmployeeId}
                    setAssignedEmployeeId={setSelectedEmployeeId}
                />
                <AdminEmployeeOverview
                    employees={employees}
                    selectedEmployeeId={effectiveSelectedEmployeeId}
                    onSelectEmployee={setSelectedEmployeeId}
                />
            </div>
        </div>
    )
}

export default AdminDashboard