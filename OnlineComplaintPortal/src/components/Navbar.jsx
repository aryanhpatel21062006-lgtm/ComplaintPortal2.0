import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <h2>Road Complaint System</h2>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/complaint">File Complaint</Link></li>
                    <li><Link to="/status">Check Status</Link></li>
                    <li><Link to="/login">Logout</Link></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
