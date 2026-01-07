import React from 'react'

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { Link } from 'react-router-dom';

function Board( {board} ) {
    const {id, name, prefs} = board;
    const hasImage = Boolean(prefs?.backgroundImage);
    return (
        <Card
            variant="elevation"
            elevation={0}
            sx={{
                borderRadius: 4,
                overflow: "hidden",
                backgroundColor: "transparent",
            }}
            className='border-b-2 border-black'>
        <CardActionArea disableRipple component={Link} to={`/boards/${id}`}   sx={{
            "&:hover": { backgroundColor: "transparent" },
            "&.Mui-focusVisible": { backgroundColor: "transparent" },
        }}>
            {hasImage ? (
            <CardMedia
                component="img"
                image={prefs.backgroundImage}
                alt={id}
                className="h-30 rounded-t-2xl"
            />
            ) : (
            <div className="h-30 bg-linear-to-r from-violet-400 to-slate-600" />
            )}
            <CardContent className='bg-background text-foreground shadow-2xs'>
            <Typography gutterBottom variant="p" component="div" className='text-base'>
                {name}
            </Typography>
            </CardContent>
        </CardActionArea>
        </Card>
  );
}

export default Board