import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import { FaLongArrowAltLeft } from "react-icons/fa";
import { useLocation, useNavigate } from 'react-router-dom';


const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/'
    return (
    <Box sx={{ flexGrow: 1 }} className='bg-background w-full h-12'>
      <AppBar position="static" className='w-full'>
        <Toolbar variant='dense' disableGutters className="w-full bg-background px-2">
          { !isHome && 
          <IconButton disableRipple
            size="small"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ ml: 2 }} 
            className='flex gap-2'
            onClick={() => navigate(-1)}
          >
            <FaLongArrowAltLeft />
            <p className='text-base font-semibold'>Back</p>
          </IconButton> }
          <div className='flex mx-auto justify-center items-center gap-3 cursor-pointer' onClick={() => navigate('/')}>
            <img src="/images/trello-icon.png" alt="logo" className='w-6'/>
            <p className='text-base font-bold'>Trello</p>
          </div>
        </Toolbar>
        
      </AppBar>
    </Box>
  );
  
}

export default Navbar