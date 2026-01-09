import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Boards from './pages/Boards'
import BoardDetails from './pages/BoardDetails'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<MainLayout/>}>
          <Route index element={<Boards/>}/>
          <Route path='/boards' element={<Boards/>}/>
          <Route path="boards/:boardId" element={<BoardDetails />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App