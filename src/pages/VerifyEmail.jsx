import React from 'react'
import {useParams} from 'react-router-dom'
import {useDispatch, useSelector} from 'react-redux'
import { useEffect } from 'react'
import { verify } from '../features/auth/authSlice'

const VerifyEmail = () => {

  const {token} = useParams()
  const dispatch = useDispatch()
  const {message, error}= useSelector(state => state.auth)

  useEffect(()=>{
    if(token){
      dispatch(verify(token))
    }
  },[])

  return (
    <div className='max-w-80 mx-auto mt-20'>
      <p className='text-2xl'>Verifying email... <br />
        please wait for a while.</p>
    </div>
  )
}

export default VerifyEmail