import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <img src="./images/logo.png" alt="Logo" />
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Menu</li>
        <li>Deals</li>
        <li>Track Order</li>
        <li>Contact</li>
      </ul>

      <button className="signin-btn">Sign In</button>
    </div>
  );
};


export default Navbar;