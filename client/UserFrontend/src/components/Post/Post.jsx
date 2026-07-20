import { useParams } from "react-router";

function Post({ title, text, author }) {
    return(
        <div className="post">
            <h1>{title}</h1>
            <p>{text}</p>
            <p>{author}</p>
        </div>
    )
}

export default Post