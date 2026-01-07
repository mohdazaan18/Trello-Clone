import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const MainLayout = () => {
  return (
    <div className='bg-background w-full min-h-screen'>
        <Navbar/>
        <Outlet/>
    </div>
  )
}

export default MainLayout