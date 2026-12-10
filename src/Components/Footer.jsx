import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">

            <Link to="/" className="footer-logo">
                MISSING
            </Link>

            <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/cases">Cases</Link>
                <Link to="/about">About</Link>
            </div>



        </footer>
    );
}

export default Footer;