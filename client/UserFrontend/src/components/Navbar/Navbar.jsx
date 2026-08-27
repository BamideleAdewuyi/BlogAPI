import { Link } from "react-router";
import styles from "./Navbar.module.css"

function Navbar({ user, setUser }) {
    return (
        <div className={styles.container}>
            <nav>
                 <Link className="link" to="/">Home</Link>
                 {user ? 
                 <>
                 <Link className="link" onClick={() => {
                    setUser(null);
                    localStorage.removeItem("token");
                    }}>Log Out</Link>
                 </> : 
                 <>
                 <Link className="link" to="/login">Log In</Link>
                 <Link className="link" to="/createAccount">Create Account</Link>
                 </> }
            </nav>
        </div>
    )
};

export default Navbar;