import React from 'react'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import Dashboard from './pages/DashBoard.jsx'
import MyProfile from './pages/MyProfile.jsx'
// import TopProducts from './components/TopProducts.jsx'

const App = () => {
  return (
    <div >

      {/* <Navbar/> */}
      <Routes>
        <Route path='/' element={<Home/>}/>
         {/* <Route path='/products' element={<TopProducts/>}/> */}
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/my-profile' element={<MyProfile/>}/>
      </Routes>
      {/* <Footer/> */}
    </div>
  )
}

export default App
