import { useState } from 'react'
import Homepage from './components/Homepage'
import LogIn from './components/LogIn'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  return (
    <>
      <Navbar />
      {currentPage === "home" && <Homepage />}
      {currentPage === "logIn" && <LogIn />}
    </>
  )
}

export default App
