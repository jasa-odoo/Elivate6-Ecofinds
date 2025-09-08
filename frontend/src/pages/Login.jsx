import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [state, setState] = useState('signup');
  const navigate=useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, seterror] = useState(false)
  const [msg, setmsg] = useState('')
  const url=import.meta.env.VITE_BACKEND_URL
  const onSubmitHandler = async (event) => {
    event.preventDefault()
    seterror(false)
    
    if (state === 'signup' && password !== confirmPassword) {
      seterror(true);
      setmsg('Password do not match!')
      return;
    }
    console.log(url)
    await axios.post(`${url}auth/${state}`,{
      name,email,password
    }).then((res)=>{
      localStorage.setItem('token',res.data.token)
      navigate('/')
      
    }).catch((e)=>{
      seterror(true);
      setmsg(e.response.data.message)
      setTimeout(() => {
        seterror(false)
      }, 5000);
      
    })
    

    // Add your form submission logic here
 
  }

  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar />
      <div className='min-h-[80vh] flex items-center'>

        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
          <p className='text-2xl font-semibold'>{state === 'signup' ? "Create Account" : "Login"}</p>
          <p>Please {state === 'signup' ? "signup" : "log in"} to Find EcoFinds.....</p>

          {
            state === 'signup' && (
              <>
                <div className='w-full'>
                  <p>Full Name</p>
                  <input
                    className='border border-zinc-300 rounded w-full p-2 mt-1'
                    type="text"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    required
                  />
                </div>
              </>
            )
          }

          <div className='w-full'>
            <p>Email</p>
            <input
              className='border border-zinc-300 rounded w-full p-2 mt-1'
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </div>

          <div className='w-full'>
            <p>Password</p>
            <input
              className='border border-zinc-300 rounded w-full p-2 mt-1'
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>

          {
            state === 'signup' && (
              <div className='w-full'>
                <p>Confirm Password</p>
                <input
                  className='border border-zinc-300 rounded w-full p-2 mt-1'
                  type="password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  value={confirmPassword}
                  required
                />
                {password && confirmPassword && password !== confirmPassword && (
                  <p className='text-red-500 text-xs mt-1'>Passwords do not match</p>
                )}
              </div>
            )
          }

          <button
            onClick={onSubmitHandler}
            className='bg-slate-700 text-white w-full py-2 rounded-md text-base hover:bg-slate-800 transition-colors'
          >
            {state === 'signup' ? "Create Account" : "Login"}
          </button>

          {error && <p className='text-red-500 text-xs mt-1'>{msg}</p>}

          {
            state === "signup"
              ? <p>Already have an account? <span onClick={() => setState('Login')} className='text-slate-700 underline cursor-pointer hover:text-slate-800'> Login here</span></p>
              : <p>Create a new account? <span onClick={() => setState('signup')} className='text-slate-600 underline cursor-pointer hover:text-slate-700'>click here</span> </p>
          }
        </div>
      </div>
      <Footer />
    </div>

  )
}

export default Login