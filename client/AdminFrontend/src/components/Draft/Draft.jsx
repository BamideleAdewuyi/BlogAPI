import { useParams, useNavigate, useOutletContext } from "react-router";
import { useEffect, useState, useRef } from "react";

function Draft() {
    let params = useParams();
    const postId = params.draftId;
    const [notFound, setNotFound] = useState(false);
    const [draft, setDraft] = useState();
    const [author, setAuthor] = useState(null);
    const [open, setOpen] = useState(false);
    const {drafts, setDrafts} = useOutletContext();
    const navigate = useNavigate();
    const ref = useRef();

    useEffect(() => {
        async function getDraft() {
            const token = localStorage.getItem("token");
            if (token) {
                try {
                    const draftRes = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/draft/${postId}`,{
                        method: "GET",
                        headers: {"Authorization": `Bearer ${token}`},
                    })
                    const json = await draftRes.json();
                    if (!json.draft) {
                        setNotFound(true);
                        return;
                    } else {
                        setDraft(json.draft);
                    }

                } catch (error) {
                    console.log(error);
                }
            }
        }
        getDraft();
    }, [])
    
    useEffect(() => {
        if (!draft || !draft.authorId || author) return;
        async function getAuthor() {
            try {
                const res = await fetch(`http://localhost:8080/user/${draft.authorId}`);
                const json = await res.json();
                setAuthor(json.user);
            } catch (error) {
                console.log(error);
            }
        }
        getAuthor();
    }, [draft?.authorId]);

    async function deleteDraft(e, draftId) {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/post/delete`, {
                    method: "DELETE",
                    headers: {"Authorization": `Bearer ${token}`,  "content-type": "application/json",},
                    body: JSON.stringify({ postId: draftId }),
                });
                const data = await res.json();
                if (data.msg) {
                    const id = data.postId;
                    setDrafts(drafts.filter(draft => draft.id != id));
                    navigate('/drafts');
                }
            } else {
                console.log("Not authorised");
            }
        } catch(error) {
            console.log(error);
        }
    }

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
            <h1>Draft not found</h1>
        )
    } else if (draft && author) {
        return(
            <div className="draft">
                <h1>{draft.title}</h1>
                <p>{draft.text}</p>
                <p>by {author.username}</p>
                <button onClick={() => navigate(`/editdraft/${draft.id}`)} type="button">Edit</button>
                <button type="button" onClick={() => setOpen(true)}>Delete</button>
                <dialog ref={ref} className="deletePostDialog">
                    <p>Delete this draft?</p>
                    <button type="button" onClick={(e) => deleteDraft(e, draft.id)}>Delete</button>
                    <button type="button" onClick={() => setOpen(false)}>Close</button>
                </dialog>
            </div>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default Draft