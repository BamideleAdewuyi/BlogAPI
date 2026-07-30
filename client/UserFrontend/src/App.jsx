import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import { Link, Outlet } from "react-router";

function App() {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
    useEffect(() => {
        async function getPosts() {
            try {
                const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/published`);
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
      <Navbar user={user}/>
      <Outlet context={{ posts, setPosts, user, setUser }}/>
    </>
  )
}

export default App
