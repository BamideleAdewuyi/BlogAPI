import Navbar from "./Navbar";

function LogIn() {
    return(
        <div className="logInContainer">
            <div className="navbarContainer">
                <Navbar />
            </div>
            <form className="logInForm" action="/" method="POST">
                <label htmlFor="username">Username</label>
                <input type="text" id="username" name="username"/>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" />
                <button type="submit">Log In</button>
            </form>
        </div>
    )
}

export default LogIn;