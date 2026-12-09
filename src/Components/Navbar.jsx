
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
                <Link to="/evidence" className="search-icon" aria-label="Search">
                    ⌕
                </Link>


                <button className="notification-icon" aria-label="Notifications">
                    <svg
                        width="23"
                        height="23"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                        <path d="M10 21h4" />
                    </svg>

                    <span className="notification-badge">1</span>
                </button>


                <Link to="/profile" className="profile-avatar" aria-label="Profile">
                    SD
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
