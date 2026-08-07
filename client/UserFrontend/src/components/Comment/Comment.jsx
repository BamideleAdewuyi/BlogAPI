import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import CommentAuthor from "../CommentAuthor/CommentAuthor";

function Comment({ id }) {
    const [comment, setComment] = useState();
    const {user, setUser} = useOutletContext();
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
                <p>{new Date(comment.postedAt.substring(0, 10)).toLocaleDateString('en-GB')}</p>
                <CommentAuthor authorId={comment.authorId}/>
                {user && user.id == comment.authorId && 
                <>
                    <button type="button">Delete</button>
                </>}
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