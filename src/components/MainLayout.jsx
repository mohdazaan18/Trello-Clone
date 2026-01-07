import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const MainLayout = () => {
  return (
    <div className="bg-background w-full min-h-screen flex flex-col">
      <Navbar />
      <div className='flex-1'>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout