import { useParams } from "react-router";
import { useEffect, useState } from "react";
import Comment from "../Comment/Comment";
import CommentOnPost from "../CommentOnPost/CommentOnPost";

function Post() {
    let params = useParams();
    const postId = params.postId;
    const [notFound, setNotFound] = useState(false);
    const [post, setPost] = useState();
    const [comments, setComments] = useState();
    const [user, setUser] = useState();
    useEffect(() => {
        async function getPost() {
            setNotFound(false);
            try {
                const res = await fetch(`http://localhost:8080/post/${postId}`);
                const json = await res.json();
                setPost(json.post);
                if (!json.post) setNotFound(true);
            } catch (error) {
                console.log(error);
            }
        }
        getPost();
    }, [postId]);

    useEffect(() => {
        async function getComments() {
            try {
                const res = await fetch(`http://localhost:8080/comment/onPost/${postId}`);
                const json = await res.json();
                setComments(json.comments);
            } catch(error) {
                console.log(error);
            }
        }
        getComments();
    }, [postId]);
    
    useEffect(() => {
        if (!post) return;
        async function getUser() {
            try {
                const res = await fetch(`http://localhost:8080/user/${post.authorId}`);
                const json = await res.json();
                setUser(json.user);
            } catch (error) {
                console.log(error);
            }
        }
        getUser();
    }, [post]);

    if (notFound) {
        return(
            <h1>Post not found</h1>
        )
    } else if (post && user && comments) {
        return(
            <div className="post">
                <h1>{post.title}</h1>
                <p>{post.text}</p>
                <p>by {user.username}</p>
                <h2>Comments</h2>
                <div>
                    {comments.length != 0  ? 
                        comments.map(({id}) => (
                            <Comment key={id} id={id}/>
                        )) : <p>No Comments</p>
                    }
                </div>
            </div>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default Post