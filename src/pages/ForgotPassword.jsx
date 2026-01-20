import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { forgot } from '../features/auth/authSlice'

const ForgotPassword = () => {
 const [form, setForm] = useState({
    email: '',
  })
  // const [email, setEmail] = useState('')

  const dispatch = useDispatch()
  const { message, error, loading } = useSelector((state) => state.auth)

  const handleSubmit = () => {
    if (form.email) {
      dispatch(forgot(form))
      setForm({email: ''})
    }
  }

  // const handleSubmit = () => {
  //   if (email) {
  //     dispatch(forgot(email))
  //     setEmail('')
  //   }
  // }

  return (
    <div className='h-screen flex justify-center items-center'>
      <div className='max-w-100 text-center mx-auto shadow-2xl p-5 lg:p-10 lg:mb-30'>
        <h1 className='text-4xl font-bold'>Forgot Password</h1>
        <p className='text-lg font-light mt-2 mb-5'>Enter email to get reset password link via your email</p>
        <div className='space-y-4'>
          <input value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type="email" placeholder='email' />
          {/* <input value={email} onChange={(e) => setEmail(e.target.value)} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type="email" placeholder='email' /> */}

          {loading ?
            <button onClick={handleSubmit} className='block w-full px-3 py-2 rounded-lg bg-gray-500 cursor-none text-white/70 font-medium' type='submit'>Loading...</button>
            :
            <button onClick={handleSubmit} className={`block w-full px-3 py-2 rounded-lg bg-green-500 cursor-pointer text-white font-medium`} type='submit'>Submit</button>
            // <button onClick={handleSubmit} className={`block w-full px-3 py-2 rounded-lg ${email ? 'bg-green-500 cursor-pointer' : 'bg-gray-400 cursor-not-allowed'}  text-white font-medium`} type='submit'>Submit</button>
          }
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword