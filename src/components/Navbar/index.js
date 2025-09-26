import React, { useState } from 'react';
import './index.css';
import { TiThMenu } from "react-icons/ti";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Foodieland</h2>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link">Home</a>
          <a href="#recipes" className="nav-link">Recipes</a>
          <a href="#blog" className="nav-link">Blog</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#about" className="nav-link">About us</a>
        </div>

        <div className="nav-social">
          <FaFacebookF className="social-icon" />
          <FaTwitter className="social-icon" />
          <FaInstagram className="social-icon" />
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <TiThMenu size={25} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;