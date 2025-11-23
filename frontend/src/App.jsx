import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CarDetails from './pages/CarDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import Bookings from './pages/Bookings'
import AdminPanel from './pages/AdminPanel'
import Navbar from './components/Navbar'

export default function App(){
  return (
    <div>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/cars/:id' element={<CarDetails/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/bookings' element={<Bookings/>} />
          <Route path='/admin' element={<AdminPanel/>} />
        </Routes>
      </div>
    </div>
  )
}
