import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            {/* Left: Brand */}
            <div className="navbar-brand">
                <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Handloom Fashions</Link>
            </div>

            {/* Center: Navigation Links */}
            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/handlooms">Handlooms</Link>
                <Link to="/designers">Designers</Link>
                <Link to="/login">Login/Signup</Link>
            </div>
        </nav>
    );
};

export default Navbar;
