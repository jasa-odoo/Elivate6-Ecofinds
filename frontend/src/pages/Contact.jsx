import React from 'react'
import assets from '../assets/asset.js'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const Contact = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar/>
      <div className='text-center text-2x1 pt-10 text-gray-500'>
        <p>
          CONTACT <span className='text-gray-700 font-semibold'>US</span>
        </p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img
          className='w-full md:max-w-[360px]'
          src={assets.contact_img}
          alt=""
        />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-600'>Our OFFICE</p>
          <p className='text-gray-500'>
            NBH-9, 5th Cross Road <br /> Basavanagudi, Bengaluru - 560050
          </p>
          <p className='text-gray-500'>
            Tel: (415) 555-0132 <br /> Email: elivate6@gmail.com
          </p>
          <p className='font-semibold text-lg text-gray-600'>
            Careers at EcoFinds
          </p>
          <p className='text-gray-500'>
            Learn more about our teams and job openings.
          </p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>
            Explore Jobs
          </button>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default Contact
