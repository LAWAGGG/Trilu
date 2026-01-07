import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Board from './pages/Board'

function App() {
  return (
    <>
     <Routes>
      <Route path='/' element={<Login></Login>}></Route>
      <Route path='/register' element={<Register></Register>}></Route>
      <Route path='/home' element={<Home></Home>}></Route>
      <Route path='/board/:id' element={<Board></Board>}></Route>
     </Routes>
    </>
  )
}

export default App
