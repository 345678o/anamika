import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <span className="brand-icon">🏸</span>
            MLRIT Sports Hub
          </Link>

          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <div className="navbar-nav">
              <Link 
                to="/" 
                className={`nav-link ${isActive('/')}`}
                onClick={closeMenu}
              >
                Home
              </Link>
              
              {user ? (
                <>
                  <Link 
                    to="/booking" 
                    className={`nav-link ${isActive('/booking')}`}
                    onClick={closeMenu}
                  >
                    Badminton
                  </Link>
                  <Link 
                    to="/multi-sport-booking" 
                    className={`nav-link ${isActive('/multi-sport-booking')}`}
                    onClick={closeMenu}
                  >
                    All Sports
                  </Link>
                  <Link 
                    to="/team" 
                    className={`nav-link ${isActive('/team')}`}
                    onClick={closeMenu}
                  >
                    Find Team
                  </Link>
                  <Link 
                    to="/tournaments" 
                    className={`nav-link ${isActive('/tournaments')}`}
                    onClick={closeMenu}
                  >
                    Tournaments
                  </Link>
                  <Link 
                    to="/profile" 
                    className={`nav-link ${isActive('/profile')}`}
                    onClick={closeMenu}
                  >
                    Profile
                  </Link>
                </>
              ) : null}
              
              <Link 
                to="/rules" 
                className={`nav-link ${isActive('/rules')}`}
                onClick={closeMenu}
              >
                Rules
              </Link>
              <Link 
                to="/about" 
                className={`nav-link ${isActive('/about')}`}
                onClick={closeMenu}
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className={`nav-link ${isActive('/contact')}`}
                onClick={closeMenu}
              >
                Contact
              </Link>
            </div>

            <div className="navbar-actions">
              {user ? (
                <div className="user-menu">
                  <span className="user-greeting text-truncate" title={`Hi, ${user.firstName}`}>
                    Hi, {user.firstName}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className="btn btn-primary"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="auth-buttons">
                  <Link 
                    to="/login" 
                    className="btn btn-primary"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="btn btn-secondary"
                    onClick={closeMenu}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;