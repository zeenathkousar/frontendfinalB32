import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Home from './Home'
import Login from './Login'
import Cart from './Cart'
import Header from './Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/cart' element={<Cart />} />

      </Routes>


    </>
  )
}

export default App
