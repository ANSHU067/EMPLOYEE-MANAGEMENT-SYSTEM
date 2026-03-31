import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data, setUserData }) => {
    return (
        <div className='mt-6 bg-white/5 border border-white/10 rounded-2xl p-4'>
            <div
                id='tasklist'
                className='h-[55%] overflow-x-auto flex items-start justify-start gap-4 flex-nowrap w-full'
            >
                {data.tasks.map((elem, idx) => {
                    if (elem.active) {
                        return <AcceptTask
                            key={idx}
                            data={elem}
                            taskIndex={idx}
                            setUserData={setUserData}
                            employeeData={data}
                        />
                    }
                    if (elem.newTask) {
                        return <NewTask
                            key={idx}
                            data={elem}
                            taskIndex={idx}
                            setUserData={setUserData}
                            employeeData={data}
                        />
                    }
                    if (elem.completed) {
                        return <CompleteTask key={idx} data={elem} />
                    }
                    if (elem.failed) {
                        return <FailedTask key={idx} data={elem} />
                    }

                })}
            </div>
        </div>
    )
}

export default TaskList