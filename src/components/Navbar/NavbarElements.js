// components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';
import './Navbar.css'; // We'll create this

const Navbar = () => {
    const location = useLocation();
    // const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Define your navigation items
    const navItems = [
        { path: '/', name: 'Sales' },
        { path: '/dashboard', name: 'Raw Data' },
    ];

    return (
        <nav className="navbar navbar-expand-lg sticky-top">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <span className="brand-text">Walmart Sales</span>
                </Link>


                <div className="collapse navbar-collapse justify-content-start" id="navbarNav">
                    <ul className="navbar-nav mb-2 mb-lg-0">
                        {navItems.map((item) => (
                            <li className="nav-item text-center" key={item.path}>
                                <Link
                                    className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                                    to={item.path}
                                >

                                    <span className="nav-text text-white">{item.name}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;