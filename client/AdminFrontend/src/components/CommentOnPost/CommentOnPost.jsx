import { useState } from "react";
import Error from "../Error/Error";

function CommentOnPost({ postId, authorId, setComments}) {

    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);

    async function postComment(e) {
        e.preventDefault();
        const commentObj = { postId, authorId, text };
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/comment/new`, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
                body: JSON.stringify(commentObj)
                }).then((res) => {
                    return res.json();
                }).then((data) => {
                    if (data.msg) {
                        setComments((previousComments) => {
                            return [...previousComments, data.comment]
                        });
                        setText('');
                    } else {
                        setErrors(data.errors.map((error) => error.msg));
                    }
                })
            } else {
                console.log("Not authorised")
            }

        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
        <div>
            <form onSubmit={postComment}>
                <label htmlFor="text">New Comment</label>
                <input value={text} type="text" name="text" id="text" onChange={e => setText(e.target.value)} />
                <button type="submit">Post Comment</button>
            </form>
            {errors.length > 0 && 
            <>
            <ul>
                {errors.map((error, index) => (
                        <li key={index}><Error error={error} /></li>
                    ))}
            </ul>
            </> }
        </div>
        </>
    )
}

export default CommentOnPost