import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import Header from '../Other/Header'
import TaskListNumber from '../Other/TaskListNumber'
import Tasklist from '../TaskList/Tasklist'

const EmployeeDashboard = (props) => {
  const [, setUserData] = useContext(AuthContext)

  return (
    <div className='min-h-screen p-6 sm:p-10 bg-[#0b0b0f]'>
      <div className='max-w-7xl mx-auto'>
        <Header changeUser={props.changeUser} data={props.data} />
        <div className='mt-6'>
          <TaskListNumber data={props.data} />
        </div>
        <Tasklist data={props.data} setUserData={setUserData} />
      </div>
    </div>
  )
}

export default EmployeeDashboard