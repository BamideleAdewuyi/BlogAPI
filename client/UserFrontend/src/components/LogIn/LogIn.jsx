import { useState } from "react"
import { useNavigate } from "react-router-dom";
import Error from "../Error/Error";

function LogIn() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    
    return(
        <div className="logInContainer">
            <form action="/login" method="POST">
                <label htmlFor="username">Username</label>
                <input value={username} type="text" name="username" id="username" onChange={e => setUsername(e.target.value)} />
                <label htmlFor="password">Password</label>
                <input value={password} type="password" name="password" id="password" onChange={e => setPassword(e.target.value)} />
                <button type="submit">Log In</button>
            </form>
        </div>
    )
}

export default LogIn