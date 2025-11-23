import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || "{}")

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-2xl font-bold text-indigo-600">CarRental</Link>
            <div className="hidden sm:flex items-center gap-4">
              <Link to="/" className="text-sm text-gray-600 hover:text-indigo-600">Home</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {token ? (
              <>
                <Link to="/bookings" className="text-sm text-gray-600 hover:text-indigo-600">My Bookings</Link>

                {user.isAdmin === 1 && (
                  <Link to="/admin" className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700">Admin</Link>
                )}

                <button onClick={logout} className="text-sm text-red-500 hover:underline">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm px-3 py-1 border rounded-md hover:bg-gray-50">Login</Link>
                <Link to="/register" className="text-sm px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
