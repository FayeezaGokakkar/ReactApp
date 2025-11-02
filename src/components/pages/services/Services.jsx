import React, { useState } from 'react'
import fur2 from '../../../assets/fur4.jpg'

const Services = () => {

  const [data, setData] = useState({
    name: '',
    email: '',
    number: '',
    password: '',
    confirmpassword: '',
    country: '',
    terms:'',
    style:''
  })

  const[error,setError]=useState({});


  // for errors

  function validate(){
    const message={}
    if(!data.name.trim()){
      message.name='Name is Required';
    }

    else if(data.name.length<3){
      message.name='Name must be more than 3 characters';
    }

    if(!data.email.trim()){
      message.email='Email is Required';
    }

    else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.email)){
      message.email='Email is Invalid';
    }

    if(!data.number.trim()){
      message.number='Number is Required';
    }

    else if(!/^\d{10}$/.test(data.number)){
      message.number='Number is Invalid';
    }

    if(!data.password.trim()){
      message.password='Password is Required';
    }

    else if(! /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(data.password)){
      message.password='Password must be atleast 8  characters long';
    }

    if(!data.confirmpassword.trim()){
      message.confirmpassword='Confirm Password is Required';
    }

    else if(data.password!==data.confirmpassword){
      message.confirmpassword='Passwords do not match';
    }
    if(!data.country){
      message.country='Country is Required';
    }
    if(!data.terms){
      message.terms='You must agree to the terms and conditions'
    }
    if(!data.style){
      message.style='Please select a furniture style';
    }
    return message;
    }

  function handleData(e) {
    // const { name, value } = e.target;


    // add other fields bcoz of checkbox
    const{name,type,value,checked}=e.target;
    const fieldvalue=type==='checked'? checked:value;
    setData({ ...data, [name]: fieldvalue });
    setError({...error,[name]:''});
  }

  function handleSubmit(e) {
    e.preventDefault();
    const msg=validate();
    if(Object.keys(msg).length>0){
      setError(msg);
      return;
    }
    alert('You have been Signed In!!')
     console.log('data', data);
    setData({
      name:'',
      email:'',
      password:'',
      confirmpassword:'',
      number:'',
      country:'',
      terms:'',
      style:'',
    })
   

  }
  return (
    <>
    <header style={{backgroundImage:`url(${fur2})`}} className='bg-cover bg-no-repeat bg-blue-300  opacity-70 flex justify-center
    '>
      <div className='w-1/3 h-auto border border-red-400 mt-4 bg-black opacity-95 ' >
        <div className='ml-16 mt-5 mb-3 '>
          <form action="" onSubmit={handleSubmit}>

            <label htmlFor="" className='mt-2 text-white font-bold text-lg'>Name</label><br />
            <input type="text" name="name" id="" placeholder='Username' className='w-96 h-10 border border-red-300 px-2 mb-3 bg-transparent text-white ' onChange={handleData} value={data.name} /><br />
            {error.name &&  <p className='text-red-600 text-xs font-semibold'> {error.name}</p>} <br />

            <label htmlFor="" className='mt-4 text-white font-bold text-lg'>Email</label><br />
            <input type="email" name="email" id="" placeholder='username@gmail.com' className='w-96 h-10 border border-red-300 px-2 mb-3 bg-transparent text-white' onChange={handleData} value={data.email} /><br />
            {error.email && <p className='text-red-600 text-xs font-semibold'>{error.email}</p>} <br />

            <label htmlFor="" className='mt-4 text-white font-bold text-lg'>Phone</label><br />
            <input type="number" name="number" id="" placeholder='Mobile Number' className='w-96 h-10 border border-red-300 px-2 mb-3 bg-transparent text-white' onChange={handleData} value={data.number} /><br />
            {error.number && <p className='text-red-600 text-xs font-semibold'>{error.number}</p>} <br />

            <label htmlFor="" className='text-white font-bold text-lg'>Password</label><br />
            <input type="password" name="password" id="" placeholder='Password' className='w-96 h-10 border border-red-300 px-2 mb-3 bg-transparent text-white' onChange={handleData} value={data.password} /><br />
            {error.password && <p className='text-red-600 text-xs font-semibold'>{error.password}</p>} <br />

            <label htmlFor="" className='mt-2 text-white font-bold text-lg'>Confirm Password</label><br />
            <input type="password" name="confirmpassword" id="" placeholder='Password' className='w-96 h-10 border border-red-300 px-2 mb-3 bg-transparent text-white' onChange={handleData} value={data.confirmpassword} /><br />
            {error.confirmpassword && <p className='text-red-600 text-xs font-semibold'>{error.confirmpassword}</p>} <br />

            <label htmlFor="" className='text-white font-bold text-lg '>Preferred Furniture Style</label> <br />
            <label className='text-white mt-2 flex gap-1 font-semibold text-base -mb-4 '>
              <input type="radio" name="style" id="" value='modern'  onChange={handleData}  checked={data.style==='modern'}  />Modern
              <input type="radio" name="style" id="" value='classic' onChange={handleData} checked={data.style==='classic'}
              className='ml-6' />Classic
              <input type="radio" name="style" id="" value='rustic'  onChange={handleData} checked={data.style==='rustic'}
              className='ml-6' />Rustic
              
            </label><br />
            {error.style && <p className='text-red-600 text-xs font-semibold'>{error.style}</p>}
            


            <select name="country" id="" className='w-96 h-10 border border-red-300 px-2 mt-6 mb-3 bg-transparent text-white
            ' onChange={handleData} value={data.country}>
              <option value="india">India</option>
              <option value="USA">USA</option>
              <option value="USA">UK</option>
            </select><br />
            {error.country && <p className='text-red-600 text-xs font-semibold'> {error.country}</p>}

          <div className='flex mt-5 mb-3 gap-2'>
            <input type="checkbox" name="terms" id="" value='agreed'  checked={data.terms==='agreed'}  onChange={handleData} />
            <p className='text-white '>I agree to the Terms and Conditions</p>
            </div>
            {error.terms && <p className='text-red-600 text-xs font-semibold '>{error.terms}</p>}

            <button className='w-24 h-10 border border-red-500 ml-36 mt-7 bg-red-500 text-white'>Sign In</button>
          </form>
        </div>
      </div>
      </header>

    </>
  )
}

export default Services
