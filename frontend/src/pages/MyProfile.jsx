import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom'

const MyProfile = () => {
  const navigate = useNavigate()
  const [userData, setUserData] = useState({
    name: "Raunak Saw",
    image: "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D", // random placeholder image
    email: 'richardjameswap@gmail.com',
    phone: '+1 1234567890',
    address: {
      line1: "6th Cross Road",
      line2: "Basavanagudi, Bengaluru - 50"
    },
    gender: 'Male',
    dob: '2005-12-17'
  });

  const [isEdit, setIsEdit] = useState(false);

  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar/>
      <div className="flex flex-col md:flex-row gap-10 items-start mt-6 p-5 ">
      <img className="mt-3 w-120 rounded" src={userData.image} alt="Profile" />

        <div className="max-w-lg flex flex-col gap-2 text-sm mx-4 ">

      {isEdit ? (
        <input
          className="bg-gray-50 text-3xl font-medium max-w-60 mt-4"
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      ) : (
        <p className="font-medium text-3xl text-neutral-800 mt-4">
          {userData.name}
        </p>
      )}

      <hr className="bg-zinc-400 h-[1px] border-none" />

      {/* Contact Information */}
      <div>
        <p className="text-neutral-500 underline my-3">CONTACT INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Email id:</p>
          <p className="text-blue-500">{userData.email}</p>

          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 max-w-52"
              type="text"
              value={userData.phone}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="text-blue-400">{userData.phone}</p>
          )}

          <p className="font-medium">Address:</p>
          {isEdit ? (
            <p>
              <input
                className="bg-gray-50"
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
                value={userData.address.line1}
                type="text"
              />
              <br />
              <input
                className="bg-gray-50"
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
                value={userData.address.line2}
                type="text"
              />
            </p>
          ) : (
            <p className="text-gray-500">
              {userData.address.line1}
              <br />
              {userData.address.line2}
            </p>
          )}
        </div>
      </div>

      {/* Basic Information */}
      <div>
        <p className="text-neutral-500 underline mt-3">BASIC INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              className="max-w-20 bg-gray-100"
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, gender: e.target.value }))
              }
              value={userData.gender}
            >
              <option value="Male">Male</option>
              <option value="Female"> Female</option>
            </select>
          ) : (
            <p className="text-gray-400">{userData.gender}</p>
          )}

          <p className="font-medium">Birthday:</p>
          {isEdit ? (
            <input
              className="max-w-28 bg-gray-100"
              type="date"
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, dob: e.target.value }))
              }
              value={userData.dob}
            />
          ) : (
            <p className="text-gray-400">{userData.dob}</p>
          )}
        </div>
      </div>

      {/* Button */}
      <div className="mt-10 flex flex-col">
        {isEdit ? (
          <button
            className="border border-bg-slate-600 px-8 py-2 rounded-full hover:bg-slate-600 hover:text-white transition-all"
            onClick={() => {
              setIsEdit(false);
            }}
          >
            Save Information
          </button>
        ) : (
          <button
            className="border border-bg-slate-600 px-8 py-2 rounded-full hover:bg-slate-600 hover:text-white transition-all"
            onClick={() => {
              setIsEdit(true);
            }}
          >
            Edit
          </button>
          
          
        )}
        <div  className='py-5'>
        <button onClick={() => navigate('/my-listingsts')} className="border border-bg-slate-600 px-8 py-2 rounded-full hover:bg-slate-600 hover:text-white transition-all">My Listings</button>
      <button onClick={() => navigate('/my-orders')} className="border border-bg-slate-600 px-8 py-2 rounded-full hover:bg-slate-600 hover:text-white transition-all">My Orders</button>
        </div>
        
      </div>
    </div>

      </div>
      
      <Footer/>
    </div>
    
  );
};

export default MyProfile;



