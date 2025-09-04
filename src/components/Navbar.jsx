import React from 'react';
import {Link} from 'react-router-dom'
function Navbar() {
  return (
    <nav className='bg-gray-800 text-white p-4 flex justify-between items-center'>
        <h1 className='text-xl font-bold'>MERN Auth</h1>
        <div className='space-x-4'>
            <Link to="/login" className='hover:text-yellow-400'>Login</Link>
            <Link to="/register" className='hover:text-yellow-400'>Register</Link>
            
        </div>
    </nav>
  )
}

export default Navbar