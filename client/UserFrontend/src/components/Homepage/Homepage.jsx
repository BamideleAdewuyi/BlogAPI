import { useEffect, useState } from "react";
import PostPreview from "../PostPreview/PostPreview";

function Homepage() {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        async function getPosts() {
            try {
                const res = await fetch('http://localhost:8080/');
                const json = await res.json();
                setPosts(json.posts);
            } catch (error) {
                console.log(error);
            }
        }
        getPosts();
    }, [])
    // console.log(posts.posts)
    // console.log(typeof(posts.posts))
    return (
        <div>
            <h1>Bloggerman</h1>
            <h1>Posts</h1>
            <div>
                {posts.map(({id, title, text}) => (
                    <PostPreview key={id} title={title} previewText={text} />
                ))}
            </div>
        </div>
    )
}

export default Homepage;