import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          📚 EduLibrary
        </Link>
        
        <ul className="navbar-nav">
          <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
          <li><Link to="/resources" className={location.pathname === '/resources' ? 'active' : ''}>Resources</Link></li>
          <li><Link to="/categories" className={location.pathname === '/categories' ? 'active' : ''}>Categories</Link></li>
          <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link></li>
          <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
          <li><Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>Login</Link></li>
          <li><Link to="/register" className={location.pathname === '/register' ? 'active' : ''}>Register</Link></li>
          <Link to="/admin-upload">Admin Upload</Link>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;