import { useParams, useOutletContext, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import Error from "../Error/Error";

function EditPost() {
    let params = useParams();
    const {setPosts} = useOutletContext();
    const postId = params.postId;
    const [post, setPost] = useState();
    const [notFound, setNotFound] = useState(false);
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function getPost() {
            const token = localStorage.getItem("token");
            if (token) {
                try {
                    const postRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/${postId}`,{
                        method: "GET",
                        headers: {"Authorization": `Bearer ${token}`},
                    })
                    const json = await postRes.json();
                    if (!json.post) {
                        setNotFound(true);
                        return;
                    } else {
                        setPost(json.post);
                        setTitle(json.post.title)
                        setText(json.post.text)
                    }

                } catch (error) {
                    console.log(error);
                }
            }
        }
        getPost();
    }, []);

    async function editPost(e, postId, title, text) {
        e.preventDefault();
        const token = localStorage.getItem("token");
        const editObj = { postId, title, text }
        if (token) {
            try {
                const editRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/edit/${post.id}`, {
                    method: "PUT",
                    headers: { "Authorization": `Bearer ${token}`,  "content-type": "application/json", },
                    body: JSON.stringify(editObj),
                });
                const data = await editRes.json();
                if (data.msg) {
                    const id = data.post.id;

                    setPosts((previousPosts) => {
                        return previousPosts.map((post) => {
                            if (post.id == id) {
                                return data.post;
                            } else {
                                return post
                            }
                        })
                        });
                    navigate(`/post/${id}`);
                } else {
                    setErrors(data.errors.map((error) => error.msg));
                }
            } catch (error) {
                console.log(error);
            }
        } else {
            console.log("Not authorised");
        }
    }

    if (notFound) {
        return(
            <h1>Post not found</h1>
        )
    } else if (post) {
        return(
            <>
                <form>
                    <label htmlFor="title">Edit Title</label>
                    <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)}/>
                    <label htmlFor="text">Edit Post</label>
                    <input value={text} type="text" name="text" id="text" onChange={e => setText(e.target.value)}/>
                    <button type="button" onClick={(e) => editPost(e, postId, title, text)}>Save changes</button>
                </form>
                {errors.length > 0 && 
                <>
                    <ul>
                        {errors.map((error, index) => (
                            <li key={index}><Error error={error} /></li>
                        ))}
                    </ul>
                </>}
            </>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default EditPost