import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const AllProducts = () => {
  // 👉 Dummy OLX-style products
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

  const { category } = useParams()
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate()

  // 👉 filter logic
  const applyFilter = () => {
    if (category) {
      setFilteredProducts(products.filter((p) => p.category === category))
    } else {
      setFilteredProducts(products)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [category])

  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar/>
    <div>
      <p className="text-gray-600">Browse through products on GreenTrade.</p>

      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">

        <button
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
            showFilter ? "bg-slate-600 text-white" : ""
          }`}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          Filters
        </button>

        <div
          className={`flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? "flex" : "hidden md:flex"
          }`}
        >
          {["Electronics", "Furniture", "Vehicles"].map((cat) => (
            <p
              key={cat}
              onClick={() =>
                category === cat ? navigate("/products") : navigate(`/products/${cat}`)
              }
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer transition-all ${
                category === cat ? "bg-indigo-100 text-black" : ""
              }`}
            >
              {cat}
            </p>
          ))}
        </div>


        <div className="w-full grid grid-cols-[repeat(auto-fill,_minmax(200px,_1fr))] gap-4 gap-y-6">
          {filteredProducts.map((item) => (
            <div
              onClick={() => navigate(`/product/${item.id}`)}
              key={item.id}
              className="border rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-5px] transition-all duration-300 shadow-sm"
            >
              <img className="w-full h-40 object-cover bg-gray-100" src={item.image} alt="" />
              <div className="p-3">
                <p className="text-gray-900 text-base font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm truncate">{item.description}</p>
                <p className="text-indigo-600 font-semibold mt-1">₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <Footer/>
    </div>
    
  )
}

export default AllProducts
