import React from "react";
import './navbar.css'
import { Link } from "react-router-dom";
const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <h2>ChariTeam</h2>
                <ul className="list_item">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/blogs">Blogs</Link></li>
                    <li><Link to="/services">Services</Link></li>
                    <li><Link to="/portfolio">Portfolio</Link></li>
                </ul>
                <button><Link to="/contact">Contact Us</Link></button>
            </nav>
        </>
    )
}
export default Navbar;