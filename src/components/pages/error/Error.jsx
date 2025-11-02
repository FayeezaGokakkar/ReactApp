import React from 'react'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <>
    <h1>404 Page Not Found</h1>
    <button> Back to 
        <Link to='/' className='text-red-500'> Home Page</Link>
    </button>

    </>
  )
}

export default Error
