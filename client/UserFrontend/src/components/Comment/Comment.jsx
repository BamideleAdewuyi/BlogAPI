import { useEffect, useState } from "react";
import CommentAuthor from "../CommentAuthor/CommentAuthor";

function Comment({ id }) {
    const [comment, setComment] = useState();
    useEffect( () => {
        async function getComment() {
            try {
                const res = await fetch(`http://localhost:8080/comment/${id}`);
                const json = await res.json();
                setComment(json.comment);
            } catch(error) {
                console.log(error);
            }
        }
        getComment();
    }, [])
    if (comment) {
        return(
            <div className="comment">
                <p>{comment.text}</p>
                <p>{comment.postedAt}</p>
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