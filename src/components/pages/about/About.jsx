import React from 'react'
import logo from '../../../assets/furlogo.png'
import fur1 from '../../../assets/fur1.jpg'

const About = () => {
  return (
    <>
    {/* <div className='w-3/4 h-96 bg-blue-100 ml-44 mt-7 bg-gradient-to-r from-cyan-100 to-blue-300 px-3 py-3 border border-red-700 '>
            <h1 className='text-center font-bold text-2xl hover:border-b-4 border-black'>ABOUT US</h1>
    
    
            <div className='flex w-11/12 h-4/5 gap-5 ml-4   '>
    
              <div className='h-32 w-1/4  mt-9  ml-4 '>
                <img src={logo} alt=""  className='w-full h-full'/>
              </div>
    
              <div className='w-3/4  h-full'>
                <p className='mt-9 leading-7 font-sans'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa, saepe et, tempore at alias doloribus totam nostrum ullam quaerat veniam recusandae voluptas dolor facere consequatur laudantium? Exercitationem laudantium deleniti sint iusto ipsum consectetur totam earum, dolores sed alias molestias rem quasi inventore eum. Laudantium consequuntur perspiciatis magnam doloremque autem velit aliquid dolore earum odio commodi amet iste id, nam labore recusandae. Laboriosam maxime suscipit dolor, tenetur dolores eos ex temporibus voluptates impedit ipsum aspernatur consequatur earum incidunt voluptas, repellendus quam asperiores. Expedita veniam est quas voluptates ab deleniti repellendus similique omnis voluptas ut quidem tempora laborum, suscipit ipsam unde doloremque.</p>
              </div>
            </div>
    
          </div> */}

          <div className='ml-28 mt-7'>
            <h1 className='text-4xl mb-4 font-serif text-violet-950 '>About Us</h1>
            <p className='text-slate-500'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
            <p className='text-slate-500'>Lorem ipsum dolor sit amet consectetur.</p>
          </div>

          <div className='w-auto mt-9 flex'>
            {/* numbers  */}
            <div className='w-2/4 ml-28 flex flex-wrap gap-6'>
              <div className=' w-72 h-52 '>
                <h1 className='text-5xl ml-4 font-bold text-violet-950'>1.</h1>
                <p className='ml-4 text-lg font-bold mt-7 text-violet-950'>Who We Are</p>
                <p className='ml-4 text-slate-00'>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                <p className='ml-4 text-slate-600'>Lorem ipsum dolor sit.</p>
              </div>

              <div className=' w-72 h-52 '>
                <h1 className='text-5xl ml-4 font-bold text-violet-950'>2.</h1>
                <p className='ml-4 text-lg font-bold mt-7 text-violet-950'>What Do We Do</p>
                <p className='ml-4 text-slate-600'>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                <p className='ml-4 text-slate-600'>Lorem ipsum dolor sit.</p>
              </div>

              <div className=' w-72 h-52 '>
                <h1 className='text-5xl ml-4 font-bold text-violet-950'>3.</h1>
                <p className='ml-4 text-lg font-bold mt-7 text-violet-950'>How Do We Help</p>
                <p className='ml-4 text-slate-600'>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                <p className='ml-4 text-slate-600'>Lorem ipsum dolor sit.</p>
              </div>

              <div className=' w-72 h-52 '>
                <h1 className='text-5xl ml-4 font-bold text-violet-950'>4.</h1>
                <p className='ml-4 text-lg font-bold mt-7 text-violet-950'>Create Success Story</p>
                <p className='ml-4 text-slate-600'>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                <p className='ml-4 text-slate-600'>Lorem ipsum dolor sit.</p>
              </div>
              
            </div>

            {/* images */}
            <div className='w-2/4 ml-28 flex flex-wrap gap-6 '>
              <img src={fur1} alt="" className='w-52 h-32 ' />
              <img src={fur1} alt="" className='w-52 h-60 -mt-14' />
              <img src={fur1} alt="" className='w-52 h-64 -mt-20' />
              <img src={fur1} alt="" className='w-52 h-32 -mt-5' />
            </div>
          </div>
    </>
  )
}

export default About
