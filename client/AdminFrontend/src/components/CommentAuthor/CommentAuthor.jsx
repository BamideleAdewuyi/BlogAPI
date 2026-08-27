import { useEffect, useState } from "react"

function CommentAuthor({ authorId }) {
    const [commentAuthor, setCommentAuthor] = useState();
    useEffect( () => {
        async function getCommentAuthor() {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/${id}/${authorId}`);
                const json = await res.json();
                setCommentAuthor(json.user);
            } catch(error) {
                console.log(error);
            }
        }
        getCommentAuthor();
    }, [authorId])
    if (commentAuthor) {
        return(
            <div className="comment">
                <p>{commentAuthor.username}</p>
            </div>
        )
    } else {
        return(
            <div>
                Loading
            </div>
        )
    }
}

export default CommentAuthor