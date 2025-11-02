import React, { useEffect, useState } from 'react'
import logo from '../../../assets/furlogo.png'
import fur1 from '../../../assets/fur1.jpg'
import fur2 from '../../../assets/fur2.jpg'
import fur3 from '../../../assets/fur3.jpg'
import fur4 from '../../../assets/fur4.jpg'
import fur5 from '../../../assets/fur5.jpg'
import fur6 from '../../../assets/fur6.jpg'
import heart from '../../../assets/heart.png'

const Content = () => {

  const [seconds, setSeconds] = useState(10);
  const [msg, setMsg] = useState('');
  const [like, setLike] = useState(false);


  useEffect(() => {
    console.log('interval started');

    if (seconds <= 0) {

      // to display it on the browser
      setMsg("Time's Up!!!");

      return;
    }

    const interval = setInterval(() => {
      setSeconds(seconds - 1);

    }, 1000)


    // clean up function
    return () => clearInterval(interval);

  }, [seconds])
  // it will re-render only when seconds is updated

  return (
    <>

      <div className='h-auto'>

        {/* banner */}
        <div className='border border-red-400 h-64 mt-6 bg-gradient-to-r from-pink-200 to-amber-100 '>
          <div className='flex justify-center mt-16'>
            <h1 className='text-3xl text-amber-700 font-medium '>Hurry Up! Flat 30% off on all Sofas - Offer ends in  <span className='text-4xl font-semibold text-black '>'{seconds}'</span> seconds!!</h1>
          </div>
          <div className='flex justify-center mt-7'>
            <h1 className='text-5xl font-serif'>{msg}</h1>
          </div>

        </div>
        <div className=' h-auto  flex flex-wrap justify-evenly bg-red-50 items-center gap-10 mt-3'>

          {/* boxes */}

          <div className="h-auto w-1/4 mt-3 hover:scale-105 transition-transform ">
            <img src={fur6} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4 flex' >
              <div>
                <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
                <p className='ml-3 text-lg font-semibold'>Bingo Fabric 5-Seater Sofa in Cloud Blue</p>
                {/* <p>Description:</p> */}
                <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
                <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
                <hr className='w-11/12 ml-4 mt-1' />
                <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
                <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
              </div>
              <div className='mr-3 -mt-2 '>
                <i className={like ? "fa-solid fa-heart" : "fa-regular fa-heart"} onClick={() => { setLike(!like) }}></i>
              </div>
            </div>

          </div>

          <div className="h-auto w-1/4  mt-7 hover:scale-105 transition-transform">
            <img src={fur4} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4 flex' >
              <div >
                <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
                <p className='ml-3 text-lg font-semibold'>Alfredo Fabric 5-Seater Sofa in Chestnut Brown</p>
                <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
                <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
                <hr className='w-11/12 ml-4 mt-1' />
                <p className='ml-3 mt-3 text-xl font-bold'>₹19,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹24,999</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
                <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹961/month</p>
              </div>
              <div className='mr-3 -mt-2 '>
                <i className={like ? "fa-solid fa-heart" : "fa-regular fa-heart"} onClick={() => { setLike(!like) }}></i>
              </div>
            </div>
          </div>


          <div className="h-auto w-1/4  mt-14 hover:scale-105 transition-transform ">
            <img src={fur5} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Fuego Fabric 5-Seater Sofa in Garnet Red</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹34,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹39,499</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI from ₹1,681/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4 mt-3 hover:scale-105 transition-transform ">
            <img src={fur1} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4 hover:scale-105 transition-transform">
            <img src={fur2} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4 hover:scale-105 transition-transform">
            <img src={fur3} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4 mt-3 hover:scale-105 transition-transform">
            <img src={fur1} className='w-full h-full bg-contain' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4  mt-3 hover:scale-105 transition-transform">
            <img src={fur2} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4  mt-3 hover:scale-105 transition-transform">
            <img src={fur3} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4 hover:scale-105 transition-transform">
            <img src={fur4} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>


          <div className="h-auto w-1/4 hover:scale-105 transition-transform">
            <img src={fur5} className='w-full h-full bg-contain ' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>

          <div className="h-auto w-1/4 hover:scale-105 transition-transform">
            <img src={fur6} className='w-full h-full bg-contain' alt="" />
            <div className='bg-white py-4'>
              <p className='ml-3 text-slate-600 text-sm'>+6 more</p>
              <p className='ml-3 text-lg font-semibold'>Bingo Fabric 3-Seater Sofa in Charcoal Grey</p>
              {/* <p>Description:</p> */}
              <p className='ml-3 text-slate-600 text-sm'>By Housify Furniture Co.</p>
              <p className='ml-3 text-slate-600 text-sm'>36-Month Warranty Available</p>
              <hr className='w-11/12 ml-4 mt-1' />
              <p className='ml-3 mt-3 text-xl font-bold'>₹23,999 <span className="line-through text-gray-400 text-lg font-semibold"> ₹29,332</span> <span className='text-lg text-green-600 font-semibold'>(18% off)</span></p>
              <p className='ml-3 text-slate-600 text-lg'>EMI starting at ₹1,153/month</p>
            </div>
          </div>

        </div>
      </div>

      {/* footer */}

      <div className='w-auto ml-5 h-96 border border-red-800  rounded-xl bg-slate-50 mt-7'>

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
            <p className='mt-2'>Store Hours:9.00 am - 8.00 pm</p>
          </div>
        </div>
        <hr className='mt-20 w-4/5 ml-28 border border-black' />
        <p className='flex justify-center mt-3'>© 2021 Housify all rights reserved</p>
      </div>


    </>
  )
}

export default Content

