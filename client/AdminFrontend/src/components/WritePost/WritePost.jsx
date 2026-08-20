import { useState } from "react";
import { useOutletContext } from "react-router";
import { useNavigate } from "react-router-dom";
import Error from "../Error/Error";

function WritePost() {
    const {user, setDrafts} = useOutletContext();
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);

    const navigate = useNavigate();
    const authorId = user.id;
    
    async function createPost(e, authorId, title, text) {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const postObj = { authorId, title, text };
                const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/validate`, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}` },
                })
                if (res.ok) {
                    const postRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/new`, {
                    method: "POST",
                    headers: { "Authorization": `Bearer ${token}`,  "content-type": "application/json", },
                    body: JSON.stringify(postObj),
                    })
                    const data = await postRes.json();
                    if (data.msg) {
                        const id = data.post.id;
                        setDrafts((previousDrafts) => {
                            return [...previousDrafts, data.post]
                            });
                        navigate(`/draft/${id}`);
                    } else {
                        setErrors(data.errors.map((error) => error.msg));
                    }
                }
            } else {
                console.log("Not authorised");
            }

        } catch (error) {
            console.log(error);
        }
    }

    async function publishPost(e, id) {
        e.preventDefault();
    }
    

    return(
        <>
            <h1>Write a new post</h1>
            <form>
                <label htmlFor="title">Title</label>
                <input value={title} type="text" name="title" id="title" onChange={e => setTitle(e.target.value)}/>
                <label htmlFor="text">Write post here</label>
                <input value={text} type="text" name="text" id="text" onChange={e => setText(e.target.value)} />
                <button type="button" onClick={(e) => createPost(e, authorId, title, text)}>Save draft</button>
                <button type="submit">Publish</button>
            </form>
        </>
    )
}

export default WritePost