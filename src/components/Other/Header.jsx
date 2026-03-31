import React from 'react'

const Header = (props) => {

  // const [username, setUsername] = useState('')

  // if(!data){
  //   setUsername('Admin')
  // }else{
  //   setUsername(data.firstName)
  // }

  const logOutUser = () => {
    localStorage.removeItem('loggedInUser')
    props.changeUser('')
    // window.location.reload()
  }


  return (
    <div className='flex items-center justify-between'>
        <div>
          <p className='text-xs text-white/60'>Welcome back</p>
          <h1 className='text-xl md:text-2xl font-semibold'>
            Hello <span className='text-2xl md:text-3xl font-bold'>{props.data ? props.data.firstName : 'Admin'}</span>
          </h1>
        </div>
        <button
          onClick={logOutUser}
          className='bg-red-600/90 hover:bg-red-600 text-base font-medium text-white px-4 py-2 rounded-lg transition-colors border border-red-400/20'
        >
          Log Out
        </button>
    </div>
  )
}

export default Header