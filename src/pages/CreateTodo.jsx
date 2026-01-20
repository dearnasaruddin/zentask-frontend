import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registration } from '../features/auth/authSlice'
import { Link } from 'react-router-dom';

const CreateTodo = () => {



  const [form, setForm] = useState({
    username: '',
    email: '',
  })

  const dispatch = useDispatch()
  const { message, error, loading } = useSelector((state) => state.auth)

  const handleSubmit = () => {
    if (form.username && form.email) {
      dispatch(registration(form))
      setForm({
        username: '',
        email: '',
      })

    }
  }


  return (
    <div className='h-screen flex justify-center items-center'>
      <div className='max-w-100 text-center mx-auto shadow-2xl p-5 lg:p-10 lg:mb-30'>
        <h1 className='text-4xl font-bold'>Create Todo</h1>
        <p className='text-lg font-light mt-2 mb-5'>Register with your valid information to explore the world of ZenTask</p>
        <div className='space-y-4'>

          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type="text" placeholder='Your text' />
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className='block border border-black/40 w-full px-3 py-2 rounded-lg' type="file" placeholder='file' />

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

export default CreateTodo