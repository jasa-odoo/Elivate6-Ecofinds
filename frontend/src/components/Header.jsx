import React from 'react'
import assets from '../assets/asset.js'

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row flex-wrap bg-slate-600 rounded-lg px-6 md:px-10 lg:px-20">
      {/* Left side */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-4 p-6 m-auto md:py-[10vw] md:mb-[-30px]">
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight lg:leading-tight">
          Buy & Sell Anything <br /> Fast, Easy, and Secure
        </p>
        <div className="flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light">
          <p>
            Explore thousands of listings,
            <br className="hidden md:block" />
            connect with buyers and sellers instantly.
          </p>
        </div>
        <a
          href="#products"
          className="flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300"
        >
          Buy & Sell Now
        </a>
      </div>

      {/* Right side */}
      <div className="md:w-1/2 relative flex justify-center items-center">
        <img
          className="w-full md:absolute bottom-0 right-0 h-auto rounded-lg"
          src={assets.header_img}
          alt="Marketplace illustration"
        />
      </div>
    </div>
  )
}

export default Header
