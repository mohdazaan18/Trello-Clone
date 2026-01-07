import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";
import { getLists, getBoardById, createList } from "../api/trello";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import ListItem from './ListItem';
import { Card, CardActionArea, CardContent, Typography } from '@mui/material';


const BoardDetails = () => {
    const { boardId } = useParams();
    const [lists, setLists] = useState([]);
    const [board, setBoard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);
    const [listTitle, setListTitle] = useState("");

    

    useEffect( () => {
        if(!boardId) return;

        async function fetchData(){
            setLoading(true);
            try {
                const [boardData,list] = await Promise.all([getBoardById(boardId),getLists(boardId)]);
                setLists(list);
                setBoard(boardData);
            }
            catch{
                console.log('Error');
            }
            finally{
                setLoading(false);
            }
        }

        fetchData();
    }, [boardId]);


    const handleCreateList = async () => {
        if (!listTitle.trim()) return;
        try {
            const newList = await createList(boardId, listTitle);
            setLists(prev => [...prev, newList]);

            setListTitle("");
            setAdding(false);
        } 
        catch {
            console.log("Failed to create list");
        }
    };

    const cancelCreateList = () => {
        setListTitle("");
        setAdding(false);
    };



    if(loading) {
        return <p>Loading...</p>
    }

    return (
        <div>
            { loading ? <p>Loading...</p> : ( <>
            <div className='flex items-start justify-center'>
                <Box sx={{ flexGrow: 1 }} className='bg-background w-full'>
                <AppBar position="static">
                    <Toolbar className='bg-header w-full h-14 px-6' variant='dense' disableGutters >
                    <IconButton
                        size="small"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }} 
                        className='flex gap-2'
                    >
                        <p className='text-base font-bold text-title'>{board.name}</p>
                    </IconButton>
                    </Toolbar>
                    
                </AppBar>
                </Box>
            </div>
            <div className='relative h-[calc(100vh-104px)] overflow-x-auto w-full overflow-hidden'>
                <div style={{backgroundImage: `url(${board?.prefs?.backgroundImage})`}} className='w-full inset-0 absolute bg-cover bg-center'/>
                <div className="relative h-full overflow-x-auto overflow-y-hidden ">
                    <div className='flex gap-3 px-3 py-3'>
                        {lists.map(list => (<ListItem key={list.id} list={list} className='shrink-0'/>))}
                        {adding ? (
                        <Card
                            elevation={0}
                            className="w-68 shrink-0 mr-0 rounded-lg h-26"
                            sx={{
                                backgroundColor: "rgba(255,255,255,0.25)",
                                backdropFilter: "blur(4px)",
                            }}
                        >
                            <CardContent className="flex flex-col gap-2">
                            <input
                                autoFocus
                                value={listTitle}
                                placeholder="List title"
                                className="w-full rounded px-2 py-1 outline-none bg-background text-foreground"
                                onChange={(e) => setListTitle(e.target.value)}
                                onBlur={cancelCreateList}
                                onKeyDown={(e) => {
                                if (e.key === "Enter") handleCreateList();
                                if (e.key === "Escape") cancelCreateList();
                                }}
                            />

                            <button
                                className="self-start rounded bg-foreground text-black text-sm font-semibold px-3 py-1"
                                onClick={handleCreateList}
                                onMouseDown={(e) => e.preventDefault()}   
                            >
                                Add list
                            </button>
                            </CardContent>
                        </Card>
                        ) : (
                        <Card
                            elevation={0}
                            className="w-68 shrink-0 mr-0 rounded-lg cursor-pointer h-20"
                            sx={{
                                backgroundColor: "rgba(255,255,255,0.25)",
                                backdropFilter: "blur(4px)",
                                borderRadius : 2
                            }}
                            onClick={() => setAdding(true)}
                        >
                            <CardContent>
                            <Typography className="text-sm font-semibold text-foreground">
                                + Add another list
                            </Typography>
                            </CardContent>
                        </Card>
                        )}
                    <div className="w-full pl-0.5" />
                    </div>
                </div>
            </div>
            
         </>)
        }
        </div>

    )
}

export default BoardDetails