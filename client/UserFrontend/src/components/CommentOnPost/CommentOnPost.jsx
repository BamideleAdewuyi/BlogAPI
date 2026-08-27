import { useState } from "react";
import Error from "../Error/Error";

function CommentOnPost({ postId, authorId, setComments}) {

    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);

    async function postComment(e) {
        e.preventDefault();
        const commentObj = { postId, authorId, text };
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/comment/new`, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
                body: JSON.stringify(commentObj)
            });
                const data = await res.json();
                if (data.msg) {
                    console.log(data.msg);
                    setComments((previousComments) => {
                        return [...previousComments, data.comment]
                    });
                    setText('');
                } else {
                    setErrors(data.errors.map((error) => error.msg));
                }    
            } catch (error) {
                console.log(error);
            }
        } else {
            console.log("Not authorised")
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