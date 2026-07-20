import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import { Link, Outlet } from "react-router";

function App() {
  return(
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default App
