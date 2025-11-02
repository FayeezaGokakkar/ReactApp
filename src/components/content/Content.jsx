import React from 'react'
import './content.css'
import logo from '../../assets/furlogo.png'
import fur1 from '../../assets/fur1.jpg'
import fur2 from '../../assets/fur2.jpg'
import fur3 from '../../assets/fur3.jpg'
import fur4 from '../../assets/fur4.jpg'
import fur5 from '../../assets/fur5.jpg'
import fur6 from '../../assets/fur6.jpg'

const Content = () => {
  return (
    <>
      <div className=' h-auto  flex flex-wrap justify-evenly bg-red-50 items-center gap-10 mt-3'>
        {/* boxes */}

        <div className="h-56 w-1/4 mt-3">
        <img src={fur1}  className='w-full h-full bg-contain rounded-3xl' alt="" /></div>
         <div className="h-56 w-1/4  mt-3">
        <img src={fur2}  className='w-full h-full bg-contain rounded-3xl' alt="" /></div>
         <div className="h-56 w-1/4  mt-3">
        <img src={fur3}  className='w-full h-full bg-contain rounded-3xl' alt="" /></div>
         <div className="h-56 w-1/4 ">
        <img src={fur4}  className='w-full h-full bg-contain rounded-3xl' alt="" /></div>
         <div className="h-56 w-1/4 ">
        <img src={fur5}  className='w-full h-full bg-contain rounded-3xl' alt="" /></div>
         <div className="h-56 w-1/4 ">
        <img src={fur6}  className='w-full h-full bg-contain rounded-3xl' alt="" /></div>
        <div className="h-56 w-1/4 ">
        <img src={fur6}  className='w-full h-full bg-contain rounded-3xl' alt="" /></div>
        
      </div>

      
    </>
  )
}

export default Content
