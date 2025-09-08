import React from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { useNavigate } from "react-router-dom"

const MyOrder = () => {
  // dummy products
  const products = [
    {
      id: 1,
      name: "Stripes: Moonlit",
      description: "Shirts",
      price: 1399,
      oldPrice: 1499,
      savings: 100,
      stock: 1,
      qty: 1,
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1753446441_8159147.jpg?w=160&dpr=1.3",
    },
    {
      id: 2,
      name: "Solids: Midnight Black",
      description: "Men Textured Shirts",
      price: 1299,
      oldPrice: 1499,
      savings: 200,
      stock: 2,
      qty: 2,
      image: "https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/1713175783_1879786.jpg?w=160&dpr=1.3",
    },
  ]

  // 👉 calculations
  const cartTotal = products.reduce((sum, item) => sum + item.price * item.qty, 0)
  const memberSavings = products.reduce((sum, item) => sum + item.savings * item.qty, 0)
  const gst = (cartTotal * 0.12).toFixed(2)
  const shipping = cartTotal > 2000 ? 0 : 50
  const finalAmount = cartTotal + parseFloat(gst) + shipping - memberSavings

  const navigate = useNavigate()

  const handlePlaceOrder = () => {
    navigate("/my-orders")
  }

  return (
    <div className="mx-4 sm:mx-[10%]">
      <Navbar />
      <p className="pb-3 font-medium text-zinc-700 border-b">My Orders</p>

      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6 mt-12">
        {/* LEFT SECTION */}
        <div className="space-y-4">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-4 border-b pb-4"
            >
              <img
                className="w-28 h-28 object-cover bg-gray-100 rounded"
                src={item.image}
                alt={item.name}
              />


              <div className="flex-1 text-sm text-zinc-600">
                <p className="text-neutral-800 font-semibold">{item.name}</p>
                <p>{item.description}</p>

                <div className="flex gap-4 mt-2">
                  <select className="border rounded px-2 py-1 text-xs">
                    <option>Size: M</option>
                  </select>
                  <select className="border rounded px-2 py-1 text-xs">
                    <option>Qty: {item.qty}</option>
                  </select>
                </div>

                <p className="text-xs mt-1">
                  Estimated Delivery by <span className="font-medium">11 Sep</span>
                </p>

                <p className="mt-2 text-indigo-600 font-medium">
                  ₹{item.price * item.qty}{" "}
                  <span className="line-through text-gray-400 ml-1">
                    ₹{item.oldPrice}
                  </span>
                </p>

                <p className="text-xs text-pink-500">
                  Member Savings: ₹{item.savings * item.qty}
                </p>
              </div>

              <div className="flex flex-col gap-2 justify-end">
              <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-slate-600 hover:text-white transition-all duration-300">
                Remove
              </button>
              <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border  hover:bg-slate-600 hover:text-white transition-all duration-300">
                Add to WishList
              </button>
            </div>
            </div>
          ))}
        </div>

        {/* RIGHT SECTION */}
        <div className="p-4 border rounded-md shadow-sm h-fit">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b pb-2">
              <span>Cart Total</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-pink-600">
              <span>Member Savings</span>
              <span>- ₹{memberSavings.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (12%)</span>
              <span>₹{gst}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Charges</span>
              {shipping === 0 ? (
                <>
                  <span className="line-through text-gray-400">₹50.00</span>
                  <span className="text-green-600">Free</span>
                </>
              ) : (
                <span>₹{shipping}</span>
              )}
            </div>
            <div className="flex justify-between font-semibold border-t pt-2">
              <span>Total Amount</span>
              <span>₹{finalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Button shifted to right */}
          <div className="flex justify-end mt-4">
            <button
              onClick={handlePlaceOrder}
              className="bg-slate-600 text-white px-6 py-2 rounded hover:bg-slate-700"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default MyOrder
