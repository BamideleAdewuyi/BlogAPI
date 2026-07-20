import { useEffect, useState } from "react";
import PostPreview from "../PostPreview/PostPreview";

function Homepage() {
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
    return (
        <div>
            <h1>Bloggerman</h1>
            <h1>Posts</h1>
            <div>
                {posts.map(({id, title, text}) => (
                    <PostPreview key={id} title={title} previewText={text} id={id} />
                ))}
            </div>
        </div>
    )
}

export default Homepage;