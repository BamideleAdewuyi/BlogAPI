import { useParams } from "react-router";
import { useEffect, useState } from "react";

function Post({ title, text, author }) {
    let params = useParams();
    const postId = params.postId;
    const [post, setPost] = useState();
    const [user, setUser] = useState();
    useEffect(() => {
        async function getPost() {
            try {
                const res = await fetch(`http://localhost:8080/post/${postId}`);
                const json = await res.json();
                setPost(json.post);
            } catch (error) {
                console.log(error);
            }
        }
        getPost();
    }, [])

    useEffect(() => {
        if (!post) return;
        async function getUser() {
            try {
                const res = await fetch(`http://localhost:8080/user/${post.authorId}`);
                const json = await res.json();
                setUser(json.user);
            } catch (error) {
                console.log(error);
            }
        }
        getUser();
    }, [post])
    if (post && user) {
        return(
            <div className="post">
                <h1>{post.title}</h1>
                <p>{post.text}</p>
                <p>by {user.username}</p>
            </div>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default Post