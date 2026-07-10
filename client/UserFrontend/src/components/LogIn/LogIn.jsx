
function LogIn() {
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