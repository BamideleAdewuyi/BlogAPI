import { Link } from "react-router";

function Navbar({ user }) {
    return (
        <>
            <nav>
                 <Link className="link" to="/">Home</Link>
                 {user ? 
                 <>
                 <Link className="link" to="/">Log Out</Link>
                 </> : 
                 <>
                 <Link className="link" to="/login">Log In</Link>
                 <Link className="link" to="/createAccount">Create Account</Link>
                 </> }
            </nav>
        </>
    )
};

export default Navbar;