import { useEffect, useState } from "react"

function CommentAuthor({ authorId }) {
    const [commentAuthor, setCommentAuthor] = useState();
    useEffect( () => {
        async function getCommentAuthor() {
            try {
                const res = await fetch(`http://localhost:8080/user/${authorId}`);
                const json = await res.json();
                setCommentAuthor(json.user);
            } catch(error) {
                console.log(error);
            }
        }
    })
    return(
        <div className="comment">
            <p>{commentAuthor.username}</p>
        </div>
    )
}

export default CommentAuthor