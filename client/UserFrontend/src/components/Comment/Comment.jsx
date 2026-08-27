import { useEffect, useState } from "react";
import CommentAuthor from "../CommentAuthor/CommentAuthor";

function Comment({ id }) {
    const [comment, setComment] = useState();

    useEffect( () => {
        async function getComment() {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/comment/${id}`);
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

    if (comment) {
        return(
            <div className="comment">
                <p>{comment.text}</p>
                <p>{new Date(comment.postedAt.substring(0, 10)).toLocaleDateString('en-GB')}</p>
                <CommentAuthor authorId={comment.authorId}/>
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