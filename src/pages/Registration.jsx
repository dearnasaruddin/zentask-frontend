import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registration } from '../features/auth/authSlice'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Registration = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const dispatch = useDispatch()
  const { message, error, loading } = useSelector((state) => state.auth)

  const handleSubmit = () => {
    if (form.username && form.email && form.password && form.confirmPassword) {
      dispatch(registration(form))
      setForm({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      })
      
    }
  }
  
  return (
    <div className='h-screen flex justify-center items-center'>
      <div className='max-w-100 text-center mx-auto shadow-2xl p-5 lg:p-10 lg:mb-30'>
        <h1 className='text-4xl font-bold'>Registration</h1>
        <p className='text-lg font-light mt-2 mb-5'>Register with your valid information to explore the world of ZenTask</p>
        <div className='space-y-4'>
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type="text" placeholder='username' />
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type="email" placeholder='email' />
          <div className="relative">
            <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type={showPassword ? 'text' : 'password'} placeholder='password' />
            {form.password &&
              <span onClick={() => setShowPassword(!showPassword)} className='cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 text-xl'>
                {
                  showPassword ?
                    <FaEye />
                    :
                    <FaEyeSlash />
                }
              </span>
            }
          </div>
          <div className='relative'>
            <input value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type={showConfirmPassword ? 'text' : 'password'} placeholder='confirm password' />
            {form.confirmPassword &&
              <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} className='cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 text-xl'>
                {
                  showConfirmPassword ?
                    <FaEye />
                    :
                    <FaEyeSlash />
                }
              </span>
            }
          </div>
          {loading ?
            <button onClick={handleSubmit} className='block w-full px-3 py-2 rounded-lg bg-gray-400 cursor-not-allowed text-white font-medium' type='submit'>Loading...</button>
            :
            <button onClick={handleSubmit} className='block w-full px-3 py-2 rounded-lg bg-green-500 cursor-pointer  text-white font-medium' type='submit'>Submit</button>
          }
          <p className='text-gray-600'>already have an account? <Link className='text-green-500' to='/login'>Login</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Registration