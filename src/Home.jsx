import React from 'react'
import { useState } from 'react';
import Header from './Navbar';
import Login from './Login';

const Home = () => {
          const [showLogin,setShowlogin]=useState(false);

  return (
    <div>
           <Header setShowlogin={setShowlogin}/>
            
           {setShowlogin?<Login setShowlogin={setShowlogin}/>:<></>} 

    </div>
  )
}

export default Home
