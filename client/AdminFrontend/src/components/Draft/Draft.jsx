import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";

function Draft() {
    let params = useParams();
    const postId = params.draftId;
    const [notFound, setNotFound] = useState(false);
    const [draft, setDraft] = useState();
    const [author, setAuthor] = useState(null);
    const navigate = useNavigate();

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
                <button type="button">Delete</button>
            </div>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default Draft