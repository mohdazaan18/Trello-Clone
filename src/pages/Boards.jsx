import React, { useEffect, useState } from "react";

import { getBoards } from "../api/trello";

import Board from "../components/boards/Board";
import NewBoard from "../components/boards/NewBoard";
import CreateBoardModal from "../components/boards/CreateBoardModal";

import { Avatar } from "@mui/material";


const Boards = () => {

  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  // getting all boards info
  async function fetchData(){
    try{
      setLoading(true);
      const output = await getBoards({});
      setBoards(output)
    } 
    catch{
      console.log("Error");
    }
    finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);
  
  const showModal = () => setOpen(true);
  const closeModal = () => setOpen(false);

  // create new board by opening modal and storing new board in boards data
  const handleCreateBoard = (newBoard) => {
    setBoards(prev => [newBoard,...prev]);
    closeModal();
  };

  return (
    <div className="w-[85%] min-h-[calc(100vh-48px)] flex flex-col mx-30 py-12 gap-8">
      <div className="text-heading flex flex-col gap-6">
        <p className="text-2xl font-bold">YOUR WORKSPACES</p>
        <div className="flex justify-start items-center gap-3">
          <Avatar variant="rounded" sx={{
            bgcolor: "#1f1f21",
            color: "white",
          }}>
          T
          </Avatar>
          <p className="text-white/70 text-xl font-bold">Trello Workspace</p>
        </div>
      </div>
      <div className='text-white grid grid-cols-4 gap-4'>
        { loading ? 
        <p>Loading...</p> : 
        <> {boards.map(board => <Board key={board.id} board={board}/>)} 
          <NewBoard showModal={showModal}/>
        </>
        }
        
      </div>
      { open &&
      <CreateBoardModal
        open={open}
        onClose={closeModal}
        onCreate={handleCreateBoard}
      /> }
    </div>
  )
}

export default Boards