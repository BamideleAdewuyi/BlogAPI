import { Link } from "react-router";

function Navbar() {
    return (
        <>
            <nav>
                 <Link className="link" to="/">Home</Link>
                 <Link className="link" to="/login">Log In</Link>
                 <Link className="link" to="/createAccount">Create Account</Link>
            </nav>
        </>
    )
};

export default Navbar;