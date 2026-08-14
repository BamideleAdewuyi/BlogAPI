import { Link } from "react-router";

function DraftPreview({ title, previewText, id }) {
    return(
        <div className="draftPreview">
            <h3>{title}</h3>
            <p>{previewText}</p>
            <Link to={`/draft/${id}`}>See whole post</Link>
        </div>
    )
}

export default DraftPreview