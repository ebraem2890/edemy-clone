import React from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Navbar = ({setShowLogin}) => {


  const isCourseListPage = location.pathname.includes('/course-list');


  return (
    <div className={`flex items-center justify-between px-4 sm:px-10 lg:px-36 border-b border-gray-500 py-4 ${isCourseListPage ? 'bg-white' : 'bg-cyan-100/70'}`}>
      <img src={assets.logo} alt='Logo' className='w-28 lg:w-32 cursor-pointer' />
      <div className='hidden md:flex items-center gap-2 text-gray-500'>
        <div className='flex items-center gap-5'>
          <button>Become Educator</button>
          | <Link to='/my-enrollments'>My Enrollments</Link>
        </div>
        <button onClick={() => setShowLogin(true)} className='bg-blue-600 text-white px-5 py-2 rounded-full'>Create Account</button>
      </div>
      {/* For Phone Screens */}
      <div className='md:hidden flex items-center gap-2 sm:gp-5 text-gray-500'>
        <div className='flex items-center gap-1 sm:gap-2 max-sm:text-xs'>
          <button>Become Educator</button>
          | <Link to='/my-enrollments'>My Enrollments</Link>
        </div>
        <button><img src={assets.user_icon} alt='' /></button>
      </div>
    </div>
  )
}

export default Navbar
