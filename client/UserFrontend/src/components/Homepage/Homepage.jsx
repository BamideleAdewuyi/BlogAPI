import { useOutletContext } from "react-router";
import PostPreview from "../PostPreview/PostPreview";
import styles from "./Homepage.module.css"

function Homepage() {
    const {posts} = useOutletContext();
    return (
        <div className="container">
            <h1>Bloggerman</h1>
            <h2>Posts</h2>
            <div className="postPreviewsContainer">
                {posts.map(({id, title, text}) => (
                    <PostPreview key={id} title={title} previewText={text} id={id} />
                ))}
            </div>
        </div>
    )
}

export default Homepage;