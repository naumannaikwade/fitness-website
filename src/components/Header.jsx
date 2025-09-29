import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <NavLink to="/" className="logo">
          NAUMAN STRENGTH
        </NavLink>

        <nav className="desktop-nav">
          {/* <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active-nav" : "nav-link"}>Home</NavLink> */}
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active-nav" : "nav-link"}>About Me</NavLink>
          <NavLink to="/services" className={({ isActive }) => isActive ? "nav-link active-nav" : "nav-link"}>Services</NavLink>
          <NavLink to="/testimonials" className={({ isActive }) => isActive ? "nav-link active-nav" : "nav-link"}>Testimonials</NavLink>
          <NavLink to="/blog" className={({ isActive }) => isActive ? "nav-link active-nav" : "nav-link"}>Blog</NavLink>
          <NavLink to="/faq" className={({ isActive }) => isActive ? "nav-link active-nav" : "nav-link"}>FAQ</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active-nav" : "nav-link"}>Contact</NavLink>
        </nav>

        <button className="mobile-menu-button" onClick={toggleMobileMenu}>
          <span className="menu-icon">&#9776;</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav className="mobile-nav">
          {/* <NavLink to="/" className="nav-link" onClick={closeMobileMenu}>Home</NavLink> */}
          <NavLink to="/about" className="nav-link" onClick={closeMobileMenu}>About Me</NavLink>
          <NavLink to="/services" className="nav-link" onClick={closeMobileMenu}>Services</NavLink>
          <NavLink to="/testimonials" className="nav-link" onClick={closeMobileMenu}>Testimonials</NavLink>
          <NavLink to="/blog" className="nav-link" onClick={closeMobileMenu}>Blog</NavLink>
          <NavLink to="/faq" className="nav-link" onClick={closeMobileMenu}>FAQ</NavLink>
          <NavLink to="/contact" className="nav-link" onClick={closeMobileMenu}>Contact</NavLink>
        </nav>
      )}
    </header>
  );
};

export default Header;
