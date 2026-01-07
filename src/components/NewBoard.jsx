import { Card } from '@mui/material'
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { IoMdCreate } from "react-icons/io";
import React from 'react'

const NewBoard = ({showModal}) => {
  return (
    <div>
       <Card onClick={() => showModal()}
            variant="elevation"
            elevation={0}
            sx={{
                borderRadius: 4,
                overflow: "hidden",
                backgroundColor: "transparent",
            }}
            className='border-b-2 border-black'>
        <CardActionArea disableRipple   sx={{
            "&:hover": { backgroundColor: "transparent" },
            "&.Mui-focusVisible": { backgroundColor: "transparent" },
        }}>
        <CardContent className='bg-violet-400 text-foreground shadow-2xs'>
            <IoMdCreate className="text-white text-4xl h-30" />
            <Typography gutterBottom variant="p" component="div" className='text-base font-bold'>
                Create New Board
            </Typography>
        </CardContent>
        </CardActionArea>
        </Card>
    </div>
  )
}

export default NewBoard