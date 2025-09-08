import { useState } from 'react'
import { NavLink, useNavigate, Link } from 'react-router-dom'
import assets from '../assets/asset'

// 👇 Replace with your real image imports
// const assets = {
//   profile_pic: "/profile.png",
//   dropdown_icon: "/dropdown.png",
//   menu_icon: "/text.png",
//   cross_icon: "/cross_icon.png",
//   logo: "/logo.png"
// }

const Navbar = () => {
  const [token, setToken] = useState(true)
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate()

  const navItems = [
    { path: "/", label: "HOME" },
    { path: "/products", label: "ALL PRODUCTS" },
    { path: "/about", label: "ABOUT" },
    { path: "/contact", label: "CONTACT" },
  ]

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
      <p className="text-2xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-black via-slate-800 to-gray-700 bg-clip-text text-transparent drop-shadow-md">
        GreenTrade
      </p>

      <ul className="hidden md:flex items-start gap-5 font-medium">
        {navItems.map(({ path, label }) => (
          <NavLink key={path} to={path}>
            <li className="py-1">
              {label}
              <hr className="border-none h-0.5 bg-slate-600 w-3/5 m-auto hidden" />
            </li>
          </NavLink>
        ))}
      </ul>
      <div className='flex gap-6'>
        <Link to="/cart">
          <img className="w-10 h-10" src={assets.cart} alt="cart" />
        </Link>

        <div className="flex items-center gap-4">
          {token ? (
            <div className="flex items-center gap-2 cursor-pointer group relative">

              <img className="w-8 h-8 rounded-full object-cover" src={assets.profile} alt="" />
              <img className="w-2.5" src={assets.dropdown_icon} alt="" />
              <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
                <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                  <p onClick={() => navigate('/my-profile')} className="hover:text-black cursor-pointer">My Profile</p>
                  <p onClick={() => navigate('/my-listingsts')} className="hover:text-black cursor-pointer">My Listings</p>
                  <p onClick={() => navigate('/my-orders')} className="hover:text-black cursor-pointer">My Order</p>
                  <p onClick={() => navigate('/cart')} className="hover:text-black cursor-pointer">Cart</p>
                  <p onClick={() => setToken(false)} className="hover:text-black cursor-pointer">Logout</p>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="bg-slate-600 text-white px-8 py-3 rounded-full font-light hidden md:block"
            >
              Login
            </button>
          )}

          {/* For Mobile */}
          <img
            onClick={() => setShowMenu(true)}
            className="w-6 md:hidden"
            src={assets.menu_icon}
            alt="menu"
          />

          {/* -----Mobile Menu----- */}
          <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
            <div className="flex items-center justify-between px-5 py-6">
              <img
                className="w-7 cursor-pointer"
                onClick={() => setShowMenu(false)}
                src={assets.cross_icon}
                alt="close"
              />
            </div>
            <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
              {navItems.map(({ path, label }) => (
                <NavLink key={path} onClick={() => setShowMenu(false)} to={path}>
                  <p className="px-4 py-2 rounded inline-block">{label}</p>
                </NavLink>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Navbar
