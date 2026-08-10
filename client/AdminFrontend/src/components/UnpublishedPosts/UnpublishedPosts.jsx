import { Link, useOutletContext } from "react-router"

function UnpublishedPosts() {
    const {user, setUser} = useOutletContext();
    const {posts, setPosts} = useOutletContext();

    if (!user) {
        return(
            <h1>You must <Link to="/login">log in</Link> to view unpublished posts</h1> 
        )
    } else {
        return(
        <h1>Unpublished Posts</h1>
    )
    }
}

export default UnpublishedPosts