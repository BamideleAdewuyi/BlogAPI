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
                <input type="text" name="username" id="username" />
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" />
                <button type="submit">Log In</button>
            </form>
        </div>
    )
}

export default LogIn