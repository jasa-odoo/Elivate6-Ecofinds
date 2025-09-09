import React from 'react'

const Footer = () => {
  return (
    <div className='md:mx-10'>

      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        {/* --------Left------ */}
        <div>
          <p className="text-2xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-black via-slate-800 to-gray-700 bg-clip-text text-transparent drop-shadow-md">
            GreenTrade
          </p>
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>EcoFinds is your trusted marketplace to buy and sell anything locally.
            Discover great deals, connect with buyers and sellers, and turn unused
            items into value—fast, easy, and secure.
          </p>
        </div>

        {/* --------Middle------ */}
        <div>
          <p className='text-xl font-medium mb-5'>Company</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        {/* --------Right------ */}
        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+1-221-433-1212</li>
            <li>raunaksaw05@gmail.com</li>
          </ul>
        </div>
      </div>
      {/* --------Copyright------ */}
      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2025@ EcoFinds - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
