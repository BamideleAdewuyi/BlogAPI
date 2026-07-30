import { useState } from "react"
import { useNavigate } from "react-router-dom";
import Error from "../Error/Error";

function CreateAccount() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [errors, setErrors] = useState([]);

    const navigate = useNavigate();


    async function addUser(e) {
        e.preventDefault();
        const userObj = { username, password, confirmPassword };
        try {
            const res = await fetch(`http://localhost:${import.meta.env.VITE_API_PORT}/user/new`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(userObj)
        }).then((res) => {
            if (res.status === 201) {
                return res.json();
            }
            if (res.status === 400) {
                return res.json();
            }
        }).then((data) => {
            if (data.msg) {
                alert(data.msg);
                navigate('/login');
            } else {
                setErrors(data.errors.map((error) => error.msg));
            }
        })

        } catch (error) {
            console.log(error);
        }
    }

    return(
        <div className="createAccountContainer">
            <form onSubmit={addUser}>
                <label htmlFor="username">Username</label>
                <input value= {username} type="text" name="username" id="username" onChange={e => setUsername(e.target.value)}/>
                <label htmlFor="password">Password</label>
                <input value={password} type="password" name="password" id="password" onChange={e => setPassword(e.target.value)} />
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input value={confirmPassword} type="password" name="confirmPassword" id="confirmPassword" onChange={e => setConfirmPassword(e.target.value)} />
                <button type="submit">Create Account</button>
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

export default CreateAccount