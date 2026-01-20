import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authApi from './authApi'
import { act } from 'react'

export const registration = createAsyncThunk('auth/register', async (data, { rejectedWithValue }) => {
  try {
    const res = await authApi.registration(data)
    return res.data
  } catch (error) {
    return rejectedWithValue(error)
  }
})
export const login = createAsyncThunk('auth/login', async (data, { rejectedWithValue }) => {
  try {
    const res = await authApi.login(data)
    return res.data
  } catch (error) {
    return rejectedWithValue(error)
  }
})
export const verify = createAsyncThunk('auth/verify', async (data, { rejectedWithValue }) => {
  try {
    const res = await authApi.verifyEmail(data)
    return res.data
  } catch (error) {
    return rejectedWithValue(error)
  }
})
export const forgot = createAsyncThunk('auth/forgot', async (data, { rejectedWithValue }) => {
  try {
    const res = await authApi.forgotPassword(data)
    return res.data
  } catch (error) {
    return rejectedWithValue(error)
}
})
export const reset = createAsyncThunk('auth/reset', async (data, { rejectedWithValue }) => {
  try {
    const res = await authApi.resetPassword(data.token, { newPassword: data.form.newPassword, confirmNewPassword: data.form.confirmNewPassword })
    return res.data
  } catch (error) {
    return rejectedWithValue(error)
  }
})

const initialState = {
  user: null,
  accessToken: null,
  loading: false,
  error: null,
  message: null
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null,
        state.accessToken = null
    }
  },
  extraReducers: (builder) => {
    builder

      .addCase(registration.pending, (state, action) => { state.loading = true })
      .addCase(registration.fulfilled, (state, action) => {
        state.loading = false
        state.message = action.payload.message
      })
      .addCase(registration.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error
      })

      .addCase(login.pending, (state) => { state.loading = true })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.user = {
          email: action.payload.email,
          username: action.payload.username
        }
        state.accessToken = action.payload.accessToken
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error
      })

      .addCase(verify.pending, (state, action) => { state.loading = true })
      .addCase(verify.fulfilled, (state, action) => { state.message = action.payload.message })
      .addCase(verify.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error
      })

      .addCase(forgot.pending, (state, action) => { state.loading = true })
      .addCase(forgot.fulfilled, (state, action) => { state.message = action.payload.message })
      .addCase(forgot.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error
      })

      .addCase(reset.pending, (state, action) => { state.loading = true })
      .addCase(reset.fulfilled, (state, action) => { state.message = action.payload.message })
      .addCase(reset.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.error
        console.log('apiHited')
      })
  }
})

export const { logout } = authSlice.actions

export default authSlice.reducer