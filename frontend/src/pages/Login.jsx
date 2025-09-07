import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';

const Login = () => {
  const [state, setState] = useState('Sign Up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error,seterror]= useState(false)
  const [msg,setmsg]=useState('')

  const onSubmitHandler = async () => {
    try {
      seterror(false)
      await axios.post($`process.env("backend_url")auth/login`,{
        name,
        username,
        password
      }).then((e)=>{
        setmsg('')
      }).catch((e)=>{
        setmsg(e)
      })
      
    } catch (e) {
      seterror(ture)
      setmsg(e)
    }
    
    // Basic validation for confirm password
    if (state === 'Sign Up' && password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    useEffect(()=>{
      const login = async()=>{
        const res = await axios.post("http://localhost:3000/");

      }
    },[])

    // Add your form submission logic here
    console.log('Form submitted:', {
      state,
      email,
      password,
      ...(state === 'Sign Up' && { name, displayName })
    });
  }

  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar/>
      <div className='min-h-[80vh] flex items-center'>

      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === 'Sign Up' ? "Create Account" : "Login"}</p>
        <p>Please {state === 'Sign Up' ? "sign up" : "log in"} to Find EcoFinds.....</p>
        {error?<div>{msg}</div>:<div>this is</div>}
        {
          state === 'Sign Up' && (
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
          state === 'Sign Up' && (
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
          {state === 'Sign Up' ? "Create Account" : "Login"}
        </button>

        {
          state === "Sign Up"
            ? <p>Already have an account? <span onClick={()=>setState('Login')} className='text-slate-700 underline cursor-pointer hover:text-slate-800'> Login here</span></p>
            : <p>Create a new account? <span onClick={()=>setState('Sign Up')} className='text-slate-600 underline cursor-pointer hover:text-slate-700'>click here</span> </p>
        }
      </div>
    </div>
    <Footer/>
    </div>

  )
}

export default Login