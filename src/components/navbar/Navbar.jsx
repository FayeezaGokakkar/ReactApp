import React, { useRef } from 'react'
import './navbar.css'
import logo from '../../assets/furlogo.png'
import { Link } from 'react-router-dom';

const Navbar = () => {

  let input =useRef();

  function handlefocus(){
    input.current.focus();

  }
  return (
    <>
      <div className='w-full h-40 border border-red-400 flex justify-between ' >
        <div className=" gap-5">
          {/* <h1>hello</h1> */}
          <Link to='/'><img src={logo} alt="" className='w-16 h-14 mt-7 ml-28' /></Link> 
          <p className='ml-24 mt-3 font-mono text-2xl font-semibold text-amber-700'>Housify</p>
        </div>

        <div className='   w-76 h-9 mt-16 ml-5 flex '>
          <input type="text" name="" id="" placeholder='Search Anything' ref={input} className='w-5/6  h-full border border-black px-4 rounded-l-xl'  />
          
          <button className='w-12 h-full bg-green-500 rounded-r-xl' onClick={handlefocus}>Go</button>
        
        </div>


        <div className=' mr-12 '>
          <ul className=' text-black flex gap-9 mt-16'>
            <li className='mb-14  hover:font-bold text-black text-2xl'>
              <Link to='/' className='mb-14  hover:font-bold text-black text-2xl'  >Home</Link>  </li>
            <li className='mb-14  hover:font-bold text-black text-2xl'>
              <Link to='/about' className='mb-14  hover:font-bold text-black text-2xl'>About</Link>
            </li>
            <li className='mb-14  hover:font-bold text-black text-2xl'>
              <Link to='/contact' className='mb-14  hover:font-bold text-black text-2xl'>Contact</Link>
            </li>
            <li className='mb-14  hover:font-bold text-white text-lg border border-red-400 px-3 py-1 rounded-2xl bg-red-500'>
              <Link to='/services'className='mb-14  hover:font-bold text-white text-xl'>Sign Up</Link></li>


          </ul>
        </div>
      </div>
    </>
  )
}

export default Navbar
