import { Link } from "react-router";

function PostPreview({ title, previewText, id }) {
    return(
        <div className="postPreview">
            <h3>{title}</h3>
            <p>{previewText}</p>
            <Link to={`/post/${id}`}>See whole post</Link>
        </div>
    )
}

export default PostPreview