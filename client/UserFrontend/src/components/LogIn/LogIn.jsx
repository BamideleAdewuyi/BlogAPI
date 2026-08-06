import { useState, useEffect } from "react"
import { useNavigate, useOutletContext, useLocation } from "react-router";
import Error from "../Error/Error";

function LogIn() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState([]);
    const [postId, setPostId] = useState(null);

    const {user, setUser} = useOutletContext();

    const navigate = useNavigate();
    const location = useLocation();
    
    if (location.state != null) {
        console.log(location.state)
    }

    // USE USEEFFECT
    // if (location.state) {
    //     const postId = Number(location.state.postId);
    // } else {
    //     const postId = null;
    // }
    useEffect(() => {
        if (!location.state) return;
        async function getPostId() {
            try {
                setPostId(location.state.postId);
            } catch (error) {
                console.log(error);
            }
        }
        getPostId();
    }, [location.state]);



    async function logIn(e) {
        e.preventDefault();
        const logInObj = { username, password };
        try {
            const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/login`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(logInObj)
        })
        
        const data = await res.json()
        console.log("Parsed server response data");
        if (res.ok && data.user) {
            setUser(data.user);
            localStorage.setItem("token", data.token);
            postId ? navigate(`/post/${postId}`) : navigate("/");
        } else {
            console.log("Login failed. Message: ", data.message);
            setErrors([data.message]);
        }
        } catch (error) {
            console.log(error);
        }
    }

    return(
        <div>
            <form  onSubmit={logIn}>
                <label htmlFor="username">Username</label>
                <input value={username} type="text" name="username" id="username" onChange={e => setUsername(e.target.value)} />
                <label htmlFor="password">Password</label>
                <input value={password} type="password" name="password" id="password" onChange={e => setPassword(e.target.value)} />
                <button type="submit">Log In</button>
            </form>
            {errors.length > 0 && 
            <>
            <ul>
                {errors.map((error, index) => (
                        <li key={index}><Error error={error} /></li>
                    ))}
            </ul>
            </> }
        </div>
    )
}

export default LogIn