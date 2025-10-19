import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { Eye, EyeOff } from 'lucide-react'

const Login = (props) => {
    
  const users = props.users
  const navigate = useNavigate()

  const [userCname, setUserCname] = useState("")
  const [userCpass, setUserCpass] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [ruser, setRuser] = useState(true)

  const handleUname = (e) => setUserCname(e.target.value)
  const handleUpass = (e) => setUserCpass(e.target.value)

  const handleSubmit = (e) => {
    e.preventDefault()
    let userfound = false

    users.forEach((list) => {
      if (list.uname === userCname && list.upass === userCpass) {
        console.log("Login Success")
        userfound = true
        navigate("/Landing", { state: { user: userCname } })
      }
    })

    if (!userfound) {
      console.log("Login Failed")
      setRuser(false)
    }
  }

  return (
    <section>
      <Navbar />
      <div className="flex flex-col items-center justify-center  text-center">
        <h1 className='font-["Bubblegum_Sans",_sans-serif] text-6xl text-[#FFD966] absolute top-40'>Student Login</h1>
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6 mt-48">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Login</h2>
          <form onSubmit={handleSubmit} className="flex flex-col relative">
            {/* Name Input */}
            <input
              type="text"
              className="bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150"
              placeholder="Name"
              onChange={handleUname}
              required
            />

            {/* Password Input with Show/Hide */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="bg-gray-100 text-gray-900 border-0 rounded-md p-2 pr-10 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 w-full"
                placeholder="Password"
                onChange={handleUpass}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPassword ? <EyeOff size={20} strokeWidth={1.8} /> : <Eye size={20} strokeWidth={1.8} />}
              </button>
            </div>

            {/* SignUp link */}
            <p className="text-gray-900 mt-2 text-sm">
              Don't have an account?{' '}
              <Link className='text-blue-500 hover:underline' to="/SignUp">
                SignUp
              </Link>
            </p>

            {/* Login Button */}
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold py-2 px-4 rounded-md mt-4 hover:bg-indigo-600 hover:to-blue-600 transition ease-in-out duration-150"
            >
              Login
            </button>

            {/* Feedback message */}
            {ruser ? (
              <p className='text-green-800 font-bold mt-3'>You can login here!!!</p>
            ) : (
              <p className='text-red-500 font-bold mt-3'>Please SignUp before Login!</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Login
