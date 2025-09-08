import React, { useContext } from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
//   import { AppContext } from '../context/AppContext'

const Products = () => {
  const navigate = useNavigate();
  const [Products, setProducts] = useState([{}]);
  const [message, setMessage] = useState([{}]);
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = axios.get("http://localhost:3000/api/products");
        if (res.products.length() > 0) {
          setProducts(res.products);
        } else {
          setMessage(res.message);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchAllProducts();
  }, []);

  // const { products } = useContext(AppContext) // ✅ using your AppContext products

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Top Products</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Browse through our most popular listings and find the best deals
        instantly.
      </p>

      <div className="w-full grid grid-cols-[repeat(auto-fill,_minmax(200px,_1fr))] gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {Products ? (
          Products.slice(0, 10).map((item, index) => (
            <div
              onClick={() => {
                navigate(`/product/${item._id}`);
                window.scrollTo(0, 0);
              }}
              key={index}
              className="border border-gray-300 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 shadow-sm hover:shadow-lg"
            >
              <img
                className="bg-gray-100 w-full h-48 object-cover"
                src={item.image}
                alt={item.name}
              />
              <div className="p-4">
                <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm truncate">
                  {item.description}
                </p>
                <p className="text-indigo-600 font-semibold mt-2">
                  ₹{item.price}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div>{message}</div>
        )}
      </div>

      <button
        onClick={() => {
          navigate("/products");
          window.scrollTo(0, 0);
        }}
        className="bg-gray-100 text-gray-700 px-12 py-3 rounded-full mt-10 hover:bg-gray-200 transition"
      >
        View More
      </button>
    </div>
  );
};

export default Products;
