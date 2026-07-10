import { Link } from "react-router";

function PostPreview({ title, previewText, author }) {
    return(
        <div className="postPreview">
            <h3>{title}</h3>
            <p>{previewText}</p>
            <p>By {author}</p>
            {/* <Link>See whole post</Link> */}
        </div>
    )
}

export default PostPreview