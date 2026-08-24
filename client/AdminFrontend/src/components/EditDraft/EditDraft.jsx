import { useParams, useOutletContext, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import Error from "../Error/Error";
function EditDraft() {
    let params = useParams();
    const {setDrafts, setPosts} = useOutletContext();
    const draftId = params.draftId;
    const [draft, setDraft] = useState();
    const [notFound, setNotFound] = useState(false);
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
            async function getDraft() {
                const token = localStorage.getItem("token");
                if (token) {
                    try {
                        const draftRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/draft/${draftId}`,{
                            method: "GET",
                            headers: {"Authorization": `Bearer ${token}`},
                        })
                        const json = await draftRes.json();
                        if (!json.draft) {
                            setNotFound(true);
                            return;
                        } else {
                            setDraft(json.draft);
                            setTitle(json.draft.title)
                            setText(json.draft.text)
                        }
    
                    } catch (error) {
                        console.log(error);
                    }
                }
            }
            getDraft();
        }, []);
    
    async function editDraft(e, postId, title, text, isDraft) {
        e.preventDefault();
        const token = localStorage.getItem("token");
        const editObj = { postId, title, text }
        if (token) {
            try {
                const editRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/edit/${draft.id}`, {
                    method: "PUT",
                    headers: { "Authorization": `Bearer ${token}`,  "content-type": "application/json", },
                    body: JSON.stringify(editObj),
                });
                const data = await editRes.json();
                if (data.msg) {
                    const id = data.post.id;
                    if (isDraft) {
                        setDrafts((previousDrafts) => {
                            return previousDrafts.map((draft) => {
                                if (draft.id == id) {
                                    return data.post;
                                } else {
                                    return draft
                                }
                            })
                            });
                        navigate(`/draft/${id}`);
                    } else {
                        const publishPostRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/publish`, {
                            method: "POST",
                            headers: { "Authorization": `Bearer ${token}`,  "content-type": "application/json", },
                            body: JSON.stringify({ postId: id }),
                        });
                        const publishData = await publishPostRes.json();
                        if (publishData.msg) {
                            setPosts((previousPosts) => {
                                return [...previousPosts, publishData.post]
                            });
                            navigate(`/post/${id}`);
                        }
                    }
                } else {
                    setErrors(data.errors.map((error) => error.msg));
                }
            } catch (error) {
                console.log(error);
            }
        } else {
            console.log("Not authorised");
        }
    }
    if (notFound) {
        return(
            <h1>Draft not found</h1>
        )
    } else if (draft) {
        return(
            <>
                <form>
                    <label htmlFor="title">Edit Title</label>
                    <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)}/>
                    <label htmlFor="text">Edit Post</label>
                    <input value={text} type="text" name="text" id="text" onChange={e => setText(e.target.value)}/>
                    <button type="button" onClick={(e) => editDraft(e, draftId, title, text, true)}>Save changes</button>
                    <button type="button" onClick={(e) => editDraft(e, draftId, title, text, false)}>Save and publish</button>
                </form>
                {errors.length > 0 && 
                <>
                    <ul>
                        {errors.map((error, index) => (
                            <li key={index}><Error error={error} /></li>
                        ))}
                    </ul>
                </>}
            </>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default EditDraft