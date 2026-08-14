import { Link, useOutletContext } from "react-router";
import DraftPreview from "../DraftPreview/DraftPreview";

function Drafts() {
    const {user, setUser} = useOutletContext();
    const {drafts, setDrafts} = useOutletContext();

    if (!user) {
        return(
            <h1>You must <Link to="/login">log in</Link> to view unpublished posts</h1> 
        )
    } else {
        return(
        <>
        <h1>Drafts</h1>
        <div>
                {drafts.map(({id, title, text}) => (
                    <DraftPreview key={id} title={title} previewText={text} id={id} />
                ))}
        </div>
        </>
    )
    }
}

export default Drafts