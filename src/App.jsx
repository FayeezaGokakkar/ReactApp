// import React from 'react'
// import Navbar from './components/navbar/Navbar'
// import Content from './components/content/Content'
// import Footer from './components/footer/Footer'


// const App = () => {
//   return (
//     <>

//     <Navbar/>
//     <Content></Content>
//     <Footer></Footer>


//     </>
//   )
// }

// export default App

import React from 'react'

import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './components/pages/home/Home';
import About from './components/pages/about/About';
import Services from './components/pages/services/Services';
import Contact from './components/pages/contact/Contact'

import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Content from './components/content/Content';
import Error from './components/pages/error/Error';

const App = () => {
  return (
    <>

      <BrowserRouter>
      <Navbar/>
       <Routes>
        <Route path='/' element={<Home/>} />
        <Route path= '/about' element={<About/>} />
          <Route path='/services' element={<Services/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='*' element= {<Error/>} />
        </Routes>
      {/* <Content/> */}
        {/* <Footer/> */}
      </BrowserRouter>

    </>
  )   
}

export default App
