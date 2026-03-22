// components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', name: 'Sales' },
        { path: '/dashboard', name: 'Raw Data' },
    ];

    return (
        <nav className="navbar sticky-top">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">
                    Walmart Sales
                </Link>

                <ul className="nav-menu">
                    {navItems.map((item) => (
                        <li className="nav-item" key={item.path}>
                            <Link
                                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                                to={item.path}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;