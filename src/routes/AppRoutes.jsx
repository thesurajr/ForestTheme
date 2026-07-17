import React from 'react'
import Home from '../pages/Home'
import About from "../pages/About"
import Service from "../pages/Service"
import { Routes, Route } from 'react-router-dom'

function AppRoutes() {
  return (
   <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/about' element={<About />} />
    <Route path='/services' element={<Service />} />
   </Routes>
  )
}

export default AppRoutes