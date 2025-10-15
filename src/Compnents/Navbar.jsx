import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="header">
      <Link to="/" className="logo">No logo</Link>
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/shopping" className="nav-link">Shopping</Link>
        <Link to="/Cart" className="nav-link">Cart</Link>

      </nav>
    </header>
  );
};

export default Navbar;
