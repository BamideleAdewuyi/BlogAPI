import { useParams } from "react-router";
import { useState, useEffect } from "react";
function EditDraft() {
    let params = useParams();
    const draftId = params.draftId;
    const [draft, setDraft] = useState();
    const [notFound, setNotFound] = useState(false);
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
                        }
    
                    } catch (error) {
                        console.log(error);
                    }
                }
            }
            getDraft();
        }, [])
    if (notFound) {
        return(
            <h1>Draft not found</h1>
        )
    } else if (draft) {
        return(
            <>
                <h1>Edit {draft.title}</h1>
            </>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default EditDraft