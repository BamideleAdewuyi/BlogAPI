import { Link, useOutletContext } from "react-router";
import PostPreview from "../PostPreview/PostPreview";

function UnpublishedPosts() {
    const {user, setUser} = useOutletContext();
    const {unpublishedPosts, setUnpublishedPosts} = useOutletContext();

    if (!user) {
        return(
            <h1>You must <Link to="/login">log in</Link> to view unpublished posts</h1> 
        )
    } else {
        return(
        <>
        <h1>Unpublished Posts</h1>
        <div>
                {unpublishedPosts.map(({id, title, text}) => (
                    <PostPreview key={id} title={title} previewText={text} id={id} />
                ))}
        </div>
        </>
    )
    }
}

export default UnpublishedPosts