import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../features/auth/authSlice'
import { Link } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

const Login = () => {

  const [showPassword, setShowPassword] = useState(false)

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const dispatch = useDispatch()
  const { message, error, loading } = useSelector((state) => state.auth)
  const handleSubmit = () => {
    if (form.email && form.password) {
      dispatch(login(form))
      setForm({
        email: '',
        password: '',
      })
    }
  }
  return (
    <div className='h-screen flex justify-center items-center'>
      <div className='max-w-100 text-center mx-auto shadow-2xl p-5 lg:p-10 lg:mb-30'>
        <h1 className='text-4xl font-bold'>Login</h1>
        <p className='text-lg font-light mt-2 mb-5'>Login to your account</p>
        <div>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg mb-4' type="email" placeholder='email' />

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
          <Link className='text-green-500 block text-sm text-end my-2' to='/forgot-password'>Forgotten Password?</Link>
          {loading ?
            <button onClick={handleSubmit} className='block w-full px-3 py-2 rounded-lg bg-gray-500 cursor-none text-white/70 font-medium' type='submit'>Loading...</button>
            :
            <button onClick={handleSubmit} className={`block w-full px-3 py-2 rounded-lg bg-green-500 cursor-pointer text-white font-medium`} type='submit'>Login</button>
          }
          <Link className='text-white block w-full px-3 py-2 rounded-lg bg-gray-400 cursor-pointer mt-2' to='/'>Create new account</Link>
        </div>
      </div>
    </div>
  )
}

export default Login