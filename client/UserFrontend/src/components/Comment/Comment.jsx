import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import CommentAuthor from "../CommentAuthor/CommentAuthor";
import Error from "../Error/Error";

function Comment({ id, getComments, setComments, postId }) {
    const [comment, setComment] = useState();
    const {user, setUser} = useOutletContext();
    const [errors, setErrors] = useState([]);
    useEffect( () => {
        async function getComment() {
            try {
                const res = await fetch(`http://localhost:8080/comment/${id}`);
                const json = await res.json();
                if (json.comment) {
                    setComment(json.comment);
                } else {
                    setComment(null);
                }
            } catch(error) {
                console.log(error);
            }
        }
        getComment();
    }, [id])

    async function deleteComment(e) {
        e.preventDefault();
        const deleteObj = { commentId: id };
        try {
            const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/comment/delete`, {
            method: "DELETE",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(deleteObj)
        })
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        if (data.msg) {
            console.log(data.msg)
        } else if (data.errors) {
            setErrors(data.errors.map((error) => error.msg));
        }
        } catch (error) {
            console.error(`Failed to delete comment: ${error}`);
        }
    }

    if (comment) {
        return(
            <div className="comment">
                <p>{comment.text}</p>
                <p>{new Date(comment.postedAt.substring(0, 10)).toLocaleDateString('en-GB')}</p>
                <CommentAuthor authorId={comment.authorId}/>
                {user && user.id == comment.authorId && 
                    <>
                        <button onClick={deleteComment} type="button">Delete</button>
                    </>}
                {errors.length > 0 && 
                    <>
                        <ul>
                            {errors.map((error, index) => (
                                    <li key={index}><Error error={error} /></li>
                                ))}
                        </ul>
                    </>
                }
            </div>
        )
    } else {
        return (
            <div>
                Loading
            </div>
        )
    }
}

export default Comment