import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { reset } from '../features/auth/authSlice'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useParams } from 'react-router-dom';
const ResetPassword = () => {

  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false)
  const { token } = useParams()

  const [form, setForm] = useState({
    newPassword: '',
    confirmNewPassword: ''
  })

  const dispatch = useDispatch()
  const { message, error, loading } = useSelector((state) => state.auth)

  const handleSubmit = () => {
    if (form.newPassword && form.confirmNewPassword && token) {
      if (form.newPassword == form.confirmNewPassword) {
        dispatch(reset({ token, form }))
        setForm({
          newPassword: '',
          confirmNewPassword: ''
        })
      }

    }
  }

  return (
    <div className='h-screen flex justify-center items-center'>
      <div className='max-w-100 text-center mx-auto shadow-2xl p-5 lg:p-10 lg:mb-30'>
        <h1 className='text-4xl font-bold'>Reset Password</h1>
        <p className='text-lg font-light mt-2 mb-5'>Enter a new password to reset your password</p>
        <div className='space-y-4'>
          <div className="relative">
            <input value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type={showNewPassword ? 'text' : 'password'} placeholder='new password' />
            {form.newPassword &&
              <span onClick={() => setShowNewPassword(!showNewPassword)} className='cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 text-xl'>
                {
                  showNewPassword ?
                    <FaEye />
                    :
                    <FaEyeSlash />
                }
              </span>
            }
          </div>
          <div className='relative'>
            <input value={form.confirmNewPassword} onChange={(e) => setForm({ ...form, confirmNewPassword: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type={showConfirmNewPassword ? 'text' : 'password'} placeholder='confirm new password' />
            {form.confirmNewPassword &&
              <span onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)} className='cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 text-xl'>
                {
                  showConfirmNewPassword ?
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
            <button onClick={handleSubmit} className={`block w-full px-3 py-2 rounded-lg ${form.newPassword == form.confirmNewPassword ? ' cursor-pointer' : 'cursor-not-allowed'}  text-white font-medium bg-green-500`} type='submit'>Submit</button>
          }
        </div>
      </div>
    </div>
  )
}

export default ResetPassword