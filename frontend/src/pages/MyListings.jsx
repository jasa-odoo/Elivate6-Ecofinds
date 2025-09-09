import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const MyListings = () => {
  // 🔹 Dummy product data for frontend preview
  const products = [
    {
      id: 1,
      name: "Stripes: Moonlit",
      description: "Shirts",
      price: 1399,
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1753446441_8159147.jpg?w=160&dpr=1.3",
    },
    {
      id: 2,
      name: "Solids: Midnight Black",
      description: "Men Textured Shirts",
      price: 1299,
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1713175783_1879786.jpg?w=160&dpr=1.3",
    },
  ]

  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar />
      <div>
        <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">My Listings</p>

        <div>
          {products.map((item, index) => (
            <div
              className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b"
              key={index}
            >
              {/* Product Image */}
              <div>
                <img
                  className="w-32 h-28 object-cover bg-gray-100"
                  src={item.image}
                  alt={item.name}
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 text-sm text-zinc-600">
                <p className="text-neutral-800 font-semibold">{item.name}</p>
                <p className="truncate">{item.description}</p>
                <p className="text-indigo-600 font-medium mt-1">₹{item.price}</p>
                <p className="text-xs mt-1">
                  <span className="text-sm text-neutral-700 font-medium">
                    Order Date:
                  </span>{' '}
                  25 July, 2025 | 8:30 PM
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 justify-end">
                <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-slate-600 hover:text-white transition-all duration-300">
                  Edit
                </button>
                <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-red-600 hover:text-white transition-all duration-300">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-12 text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-slate-600 hover:text-white transition-all duration-300">
          Add Product
        </button>
      </div>
      <Footer />
    </div>

  )
}

export default MyListings
