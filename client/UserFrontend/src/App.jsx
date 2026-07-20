import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import { Link, Outlet } from "react-router";

function App() {
  const [posts, setPosts] = useState([]);
    useEffect(() => {
        async function getPosts() {
            try {
                const res = await fetch('http://localhost:8080/published');
                const json = await res.json();
                setPosts(json.publishedPosts);
            } catch (error) {
                console.log(error);
            }
        }
        getPosts();
    }, [])
  return(
    <>
      <Navbar />
      <Outlet context={[posts, setPosts]}/>
    </>
  )
}

export default App
