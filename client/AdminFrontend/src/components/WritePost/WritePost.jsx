import { useState } from "react";
import { useOutletContext } from "react-router";
import { useNavigate } from "react-router-dom";
import Error from "../Error/Error";

function WritePost() {
    const {user, setUser} = useOutletContext();
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);

    const authorId = user.id;

    async function createPost(e, authorId, title, text) {
        e.preventDefault();
        const postObj = { authorId, title, text };

        try {
            const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/new`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(postObj)
        }).then((res) => {
            return res.json();
        }).then((data) => {
            console.log(data);
            if (data.msg) {
                console.log(data.msg);
                navigate('/');
            } else {
                setErrors(data.errors.map((error) => error.msg));
            }
        })

        } catch (error) {
            console.log(error);
        }
    };

    return(
        <>
            <h1>Write a new post</h1>
            <form>
                <label htmlFor="title">Title</label>
                <input value={title} type="text" name="title" id="title" onChange={e => setTitle(e.target.value)}/>
                <label htmlFor="text">Write post here</label>
                <input value={text} type="text" name="text" id="text" onChange={e => setText(e.target.value)} />
                <button type="button">Save for later</button>
                <button type="submit">Publish</button>
            </form>
        </>
    )
}

export default WritePost