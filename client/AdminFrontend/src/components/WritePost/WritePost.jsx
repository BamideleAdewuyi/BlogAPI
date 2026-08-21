import { useState } from "react";
import { useOutletContext } from "react-router";
import { useNavigate } from "react-router-dom";
import Error from "../Error/Error";

function WritePost() {
    const {user, setDrafts, setPosts} = useOutletContext();
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);

    const navigate = useNavigate();
    const authorId = user.id;
    
    async function createPost(e, authorId, title, text, isDraft) {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const postRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/new`, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}`,  "content-type": "application/json", },
                body: JSON.stringify({authorId, title, text}),
                });
                const data = await postRes.json();
                if (data.msg) {
                    const id = data.post.id;
                    if (isDraft) {
                        setDrafts((previousDrafts) => {
                            return [...previousDrafts, data.post]
                            });
                        navigate(`/draft/${id}`);
                    } else {
                        const publishPostRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/publish`, {
                            method: "POST",
                            headers: { "Authorization": `Bearer ${token}`,  "content-type": "application/json", },
                            body: JSON.stringify({ postId: id }),
                        });
                        const publishData = await publishPostRes.json();
                        if (publishData.msg) {
                            setPosts((previousPosts) => {
                                return [...previousPosts, publishData.post]
                            });
                            navigate(`/post/${id}`);
                        }
                    }
                } else {
                    setErrors(data.errors.map((error) => error.msg));
                }
            } else {
                console.log("Not authorised");
            }

        } catch (error) {
            console.log(error);
        }
    }

    return(
        <>
            <h1>Write a new post</h1>
            <form onSubmit={(e) => createPost(e, authorId, title, text, false)}>
                <label htmlFor="title">Title</label>
                <input value={title} type="text" name="title" id="title" onChange={e => setTitle(e.target.value)}/>
                <label htmlFor="text">Write post here</label>
                <input value={text} type="text" name="text" id="text" onChange={e => setText(e.target.value)} />
                <button type="button" onClick={(e) => createPost(e, authorId, title, text, true)}>Save draft</button>
                <button type="submit">Publish</button>
            </form>
            {errors.length > 0 &&
            <>
                <ul>
                    {errors.map((error, index) => (
                        <li key={index}><Error error={error} /></li>
                    ))}
                </ul>
            </> }
        </>
    )
}

export default WritePost