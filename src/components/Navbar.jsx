import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar animate-fade-in">
      <h1 className="gradient-text" style={{ cursor: 'pointer' }}>AI Course Feedback</h1>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/student-dashboard">Dashboard</Link></li>
        <li><Link to="/admin-dashboard">Admin Panel</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
