import { useParams, Link, Outlet, useOutletContext } from "react-router";
import { useEffect, useState } from "react";
import Comment from "../Comment/Comment";
import CommentOnPost from "../CommentOnPost/CommentOnPost";
import Error from "../Error/Error";

function Post() {
    let params = useParams();
    const postId = params.postId;
    const [notFound, setNotFound] = useState(false);
    const [post, setPost] = useState();
    const [comments, setComments] = useState();
    const [author, setAuthor] = useState(null);
    const [errors, setErrors] = useState([]);
    const {user, setUser} = useOutletContext();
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

    async function deleteComment(e, commentId) {
        e.preventDefault();
        const deleteObj = { commentId };
        try {
            const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/comment/delete`, {
            method: "DELETE",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(deleteObj)
        })
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        if (data.msg) {
            console.log(data.msg)
            setComments((previousComments) => {
                return previousComments.filter((comment) => Number(comment.id) != Number(commentId));
            })
        } else if (data.errors) {
            setErrors(data.errors.map((error) => error.msg));
        }
        } catch (error) {
            console.error(`Failed to delete comment: ${error}`);
        }
    }
    
    useEffect(() => {
        if (!post || !post.authorId) return;
        async function getAuthor() {
            try {
                const res = await fetch(`http://localhost:8080/user/${post.authorId}`);
                const json = await res.json();
                setAuthor(json.user);
            } catch (error) {
                console.log(error);
            }
        }
        getAuthor();
    }, [post?.authorId]);

    if (notFound) {
        return(
            <h1>Post not found</h1>
        )
    } else if (post && author && comments) {
        return(
            <div className="post">
                <h1>{post.title}</h1>
                <p>{post.text}</p>
                <p>by {author.username}</p>
                <h2>Comments</h2>
                <div>
                    {user ? 
                        <CommentOnPost setComments={setComments} postId={Number(postId)} authorId={user.id}/>
                    :   <p><Link state={{ postId: post.id }} className="link" to="/login">Log in</Link> to post a comment</p>}
                </div>
                <div>
                    {comments.length != 0  ? 
                        comments.map(({id, authorId}) => (
                            <>
                                <Comment key={id} id={id}/>
                                {user && user.id == authorId && 
                                <>
                                    <button>Delete</button>
                                </>}
                            </>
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