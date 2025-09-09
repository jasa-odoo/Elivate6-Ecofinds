import React from 'react'
import { useNavigate } from 'react-router-dom'

const TopProducts = () => {
  const navigate = useNavigate()

  const products = [
    {
      id: 1,
      name: "Stripes: Moonlit",
      description: "Shirts",
      category: "Vehicles",
      price: 1399,
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1753446441_8159147.jpg?w=160&dpr=1.3",
    },
    {
      id: 2,
      name: "Solids: Midnight Black",
      description: "Men Textured Shirts",
      price: 1299,
      category: "Vehicles", 
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1713175783_1879786.jpg?w=160&dpr=1.3",
    },
    {
      id: 3,
      name: "Stripes: Moonlit",
      description: "Shirts",
      category: "Vehicles",
      price: 1399,
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1753446441_8159147.jpg?w=160&dpr=1.3",
    },
    {
      id: 4,
      name: "Solids: Midnight Black",
      description: "Men Textured Shirts",
      price: 1299,
      category: "Vehicles", 
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1713175783_1879786.jpg?w=160&dpr=1.3",
    },
    {
      id: 5,
      name: "Stripes: Moonlit",
      description: "Shirts",
      category: "Vehicles",
      price: 1399,
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1753446441_8159147.jpg?w=160&dpr=1.3",
    },
  ]

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Top Products</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Browse through our most popular listings and find the best deals instantly.
      </p>

      <div className="w-full grid grid-cols-[repeat(auto-fill,_minmax(200px,_1fr))] gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {products.slice(0, 10).map((item) => (
          <div
            onClick={() => {
              navigate(`/product/${item._id}`)
              window.scrollTo(0, 0)
            }}
            key={item._id}
            className="border border-gray-300 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 shadow-sm hover:shadow-lg"
          >
            <img
              className="bg-gray-100 w-full h-64 object-cover"
              src={item.image}
              alt={item.name}
            />
            <div className="p-4">
              <p className="text-gray-900 text-lg font-medium">{item.name}</p>
              <p className="text-gray-600 text-sm truncate">{item.description}</p>
              <p className="text-indigo-600 font-semibold mt-2">₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => {
          navigate('/products')
          window.scrollTo(0, 0)
        }}
        className="bg-gray-200 text-gray-700 px-12 py-3 rounded-full mt-10 hover:bg-slate-600 hover:text-white transition"
      >
        View More
      </button>
    </div>
  )
}

export default TopProducts
