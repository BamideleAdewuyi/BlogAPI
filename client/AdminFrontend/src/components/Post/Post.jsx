import { useParams, Link, useOutletContext, useNavigate } from "react-router";
import { useEffect, useState, useRef } from "react";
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
    const [open, setOpen] = useState(false);
    const {user, posts, setPosts} = useOutletContext();
    const navigate = useNavigate();
    const ref = useRef();
    useEffect(() => {
        async function getPost() {
            setNotFound(false);
            try {
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/post/${postId}`);
                const json = await res.json();
                setPost(json.post);
                if (!json.post) setNotFound(true);
            } catch (error) {
                console.log(error);
            }
        }
        getPost();
    }, [postId]);

    async function getComments() {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/comment/onPost/${postId}`);
                const json = await res.json();
                setComments(json.comments);
            } catch(error) {
                console.log(error);
            }
        }
    
    useEffect(() => {
        getComments();
    }, [postId]);

    async function deletePost(e, postId) {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/post/delete`, {
                    method: "DELETE",
                    headers: {"Authorization": `Bearer ${token}`,  "content-type": "application/json",},
                    body: JSON.stringify({ postId }),
                });
                const data = await res.json();
                if (data.msg) {
                    const id = data.postId;
                    setPosts(posts.filter(post => post.id != id));
                    navigate('/');
                }
            } else {
                console.log("Not authorised");
            }
        } catch(error) {
            console.log(error);
        }
    }

    async function deleteComment(e, commentId) {
        e.preventDefault();
        const deleteObj = { commentId: Number(commentId) };
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/comment/delete`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
                body: JSON.stringify(deleteObj)
                })
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                const data = await res.json();
                if (data.msg) {
                    console.log(data.msg)
                    await getComments();
                } else if (data.errors) {
                    setErrors(data.errors.map((error) => error.msg));
                }
            } else {
                console.log("Not authorised");
            }
        } catch (error) {
            console.error(`Failed to delete comment: ${error}`);
        }
    }
    
    useEffect(() => {
        if (!post || !post.authorId) return;
        async function getAuthor() {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/user/${post.authorId}`);
                const json = await res.json();
                setAuthor(json.user);
            } catch (error) {
                console.log(error);
            }
        }
        getAuthor();
    }, [post?.authorId]);

    useEffect(() => {
        if (ref.current) {
            if (open) {
                ref.current.showModal();
            } else {
                ref.current.close();
            }
        }
    }, [open])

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
                <p>Published: {new Date(post.postedAt).toLocaleDateString('en-uk', { weekday:"long", year:"numeric", month:"short", day:"numeric"})}</p>
                {user && 
                    <>
                        <button type="button" onClick={() => navigate(`/editpost/${postId}`)}>Edit</button>
                        <button type="button" onClick={() => setOpen(true)} >Delete</button>
                    </>
                }
                {user && 
                    <dialog ref={ref} className="deletePostDialog">
                        <p>Delete this post?</p>
                        <button type="button" onClick={(e) => deletePost(e, post.id)}>Delete</button>
                        <button type="button" onClick={() => setOpen(false)}>Close</button>
                    </dialog>
                }
                <h2>Comments</h2>
                {user ? 
                    <CommentOnPost key={postId} setComments={setComments} postId={Number(postId)} authorId={user.id}/>
                :   <p key={postId}><Link state={{ postId: post.id }} className="link" to="/login">Log in</Link> to post a comment</p>}
                <div>
                    {comments.length != 0  ? 
                        comments.map(({id, authorId}) => (
                            <div key={id}>
                                <Comment key={id} id={id}/>
                                {user && user.id == authorId && 
                                <>
                                    <button key={id} onClick={(e) => deleteComment(e, id)} type="button">Delete</button>
                                </>}
                                {errors.length > 0 && 
                                    <>
                                    <ul>
                                        {errors.map((error, index) => (
                                                <li key={index}><Error error={error} /></li>
                                            ))}
                                    </ul>
                                </> }
                            </div>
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