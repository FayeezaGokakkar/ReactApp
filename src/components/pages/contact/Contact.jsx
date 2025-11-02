import React from 'react'
import fur1 from '../../../assets/fur1.jpg'

const Contact = () => {
  return (
    <>
    <header className='w-auto h-screen bg-no-repeat bg-cover py-32 ' style={{backgroundImage:`url(${fur1})`}}>
    <div className='w-3/4 ml-48 h-96 border border-red-800  rounded-xl bg-slate-50'>

    <div className=' flex justify-evenly gap-7 '>
      <div className='ml-3 mt-14'>
        <p className='text-3xl font-serif mb-2 font-bold'>Housify</p>
        <p>Lorem ipsum, dolor sit amet consectetur</p> 
        <p>adipisicing elit. Hic,et. Odio voluptatum</p> 
        <p>officia culpa ducimus dignissimos prae.</p>
      </div>

       <div className='mt-14 '>
        <p className='font-bold text-xl mb-2'>Quick Links</p>
        <p className='mt-2'>Home</p>
        <p className='mt-2'>About Us</p>
        <p className='mt-2'>Services</p>
        <p className='mt-2'>Contact</p>
       
      </div>

       <div className='mt-14'>
        <p className='font-bold text-xl mb-2'>Terms</p>
        <p className='mt-2'>Privacy Policy</p>
        <p className='mt-2'>Terms and Conditions</p>
        <p className='mt-2'>Returns and Refunds</p>
        <p className='mt-2'>Shipping Policy</p>
      </div>

       <div className='mt-14'>
        <p className='font-bold text-xl mb-2'>Information</p>
        <p className='mt-2'>hhkjfjkfnjdfnd,ng,n kjljffkl</p>
        <p className='mt-2'>Phone:0831-869-75</p>
        <p className='mt-2'>Email:khdjdkdfn@khjf</p>
        <p  className='mt-2'>Store Hours:9.00 am - 8.00 pm</p>
      </div>
    </div>
    <hr className='mt-20 w-4/5 ml-28 border border-black' />
    <p className='flex justify-center mt-3'>© 2021 Housify all rights reserved</p>
    </div>
    </header>
    </>
  )
}

export default Contact
