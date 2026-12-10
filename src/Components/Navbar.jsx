
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                MISSING</Link>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/cases">Cases</Link>
                <Link to="/about">About</Link>
            </div>

            <div className="navbar-actions">
                <Link to="/Cases" className="search-icon" aria-label="Search">
                    ⌕
                </Link>





                <Link to="/profile" className="profile-avatar" aria-label="Profile">
                    SD
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
