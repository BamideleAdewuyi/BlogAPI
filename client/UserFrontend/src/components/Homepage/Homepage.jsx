import { useEffect, useState } from "react";
import PostPreview from "../PostPreview/PostPreview";

function Homepage() {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        async function getPosts() {
            try {
                const res = await fetch('http://localhost:8080/');
                const json = await res.json();
                setPosts(json);
            } catch (error) {
                console.log(error);
            }
        }
        getPosts();
    }, [])
    return (
        <div>
            <h1>Bloggerman</h1>
        </div>
    )
}

export default Homepage;