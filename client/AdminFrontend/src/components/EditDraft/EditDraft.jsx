import { useParams } from "react-router";
import { useState, useEffect } from "react";
function EditDraft() {
    let params = useParams();
    const draftId = params.draftId;
    const [draft, setDraft] = useState();
    const [notFound, setNotFound] = useState(false);
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);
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
                    <button type="button">Save changes</button>
                    <button type="button">Save and publish</button>
                </form>
            </>
        )
    } else {
        return(
            <h1>Loading</h1>
        )
    }
}

export default EditDraft