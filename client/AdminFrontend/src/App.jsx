import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import { Link, Outlet } from "react-router";

function App() {
  const [posts, setPosts] = useState([]);
  const [unpublishedPosts, setUnpublishedPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getPosts() {
      try {
          const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/published`, );
          const json = await res.json();
          setPosts(json.publishedPosts);
      } catch (error) {
          console.log(error);
      }
    }
    getPosts();
  }, []);

  useEffect(() => {
    async function getToken() {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/validate`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}` },
          })

          const data = await res.json();

          if (res.ok) {
            setUser(data);
            setIsLoading(false);
            try {
                const unpublishedRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/unpublished`, {
                  method: "GET",
                  headers: { "Authorization": `Bearer ${token}` },
                });
                const json = await unpublishedRes.json();
                setUnpublishedPosts(json.unpublishedPosts);
            } catch (error) {
                console.log(error);
            }
          } else {
            setUser(null);
            setIsLoading(false);
            localStorage.removeItem("token");
          }
        } else {
          setIsLoading(false);
        }
        
      } catch (error) {
        console.log(error);
      }
    }
    getToken()
  }, []);

  if (!isLoading) {
    return(
      <>
        <Navbar user={user} setUser={setUser}/>
        <Outlet context={{ posts, setPosts, user, setUser, unpublishedPosts, setUnpublishedPosts }}/>
      </>
    )
  } else {
    return(
      <h1>Loading</h1>
    )
  }
}

export default App