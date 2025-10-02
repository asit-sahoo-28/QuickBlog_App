
import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const Login = () => {
  const { axios, login, navigate } = useAppContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post('/api/admin/login', { email, password })
      if (data.success) {
        login(data.token) 
        toast.success('Login successful')
        navigate('/admin/comments') 
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-full max-w-sm p-6 border border-primery/30 shadow-xl shadow-primery/15 rounded-lg">
        <div className="flex flex-col items-center justify-center">
          <div className="w-full py-6 text-center">
            <h1 className="text-3xl font-bold">
              <span className="text-primery">Admin</span> Login
            </h1>
            <p className="font-light">Enter your credentials to access the admin panel</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 w-full text-gray-600">
            <div className="flex flex-col mb-4">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email id"
                required
                className="border-b-2 border-gray-300 p-2 outline-none"
              />
            </div>
            <div className="flex flex-col mb-6">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your Password"
                required
                className="border-b-2 border-gray-300 p-2 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 font-medium bg-primery text-white rounded cursor-pointer hover:bg-primery/90 transition-all"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login





