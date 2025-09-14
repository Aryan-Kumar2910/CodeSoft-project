import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar(){
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');
  const isAdmin = localStorage.getItem('isAdmin') === 'true'; // ✅ check admin flag

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('isAdmin'); // ✅ clear admin flag
    navigate('/');
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        {/* Brand / Logo */}
        <div className="brand">
          <Link to="/" className="brand-link">
            <div className="logo-circle">E</div>
            <div className="brand-text">EcoBazaar</div>
          </Link>
        </div>

        {/* Main nav links */}
        <nav className="nav-links" aria-label="main navigation">
          <Link to="/shop">Shop</Link>
          <Link to="/shop?category=decor">Decor</Link>
          <Link to="/shop?category=home">Home</Link>
          <Link to="/shop?category=kids">Kids</Link>
          <Link to="/impact">Impact</Link>
        </nav>

        {/* Right side actions */}
        <div className="nav-actions">
          <Link to="/cart" className="cart-link">Cart</Link>
          { token ? (
            <>
              <span className="nav-user">Hi, {name || 'User'}</span>
              {isAdmin && (
                <Link to="/admin" className="btn small">Admin Panel</Link>
              )}
              <button className="btn small logout" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn small">Login</Link>
              <Link to="/register" className="btn small">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
