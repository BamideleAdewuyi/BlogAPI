import { useParams } from "react-router";
import { useEffect, useState } from "react";

function Post({ title, text, author }) {
    let params = useParams();
    const postId = params.postId;
    const [post, setPost] = useState();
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
    return(
        <div className="post">
            <h1>{title}</h1>
            <p>{text}</p>
            <p>{author}</p>
        </div>
    )
}

export default Post