import { useState } from "react";
import { useOutletContext } from "react-router";

function WritePost() {
    const {user, setUser} = useOutletContext();
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    
    return(
        <>
            <h1>Write a new post</h1>
            <form>
                <label htmlFor="title">Title</label>
                <input type="text" name="title" id="title"/>
                <label htmlFor="text">Write post here</label>
                <input type="text" name="text" id="text" />
                <button type="button">Save for later</button>
                <button type="submit">Publish</button>
            </form>
        </>
    )
}

export default WritePost