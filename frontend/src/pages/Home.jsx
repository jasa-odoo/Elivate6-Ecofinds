import React from 'react'
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TopProducts from '../components/TopProducts'
// import TopProducts from '../components/TopProducts'

const Home = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar/>
      <Header/>
      <TopProducts/>
      <Footer/>
    </div>
  )
}

export default Home
