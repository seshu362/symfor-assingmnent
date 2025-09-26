import React from 'react';
import './index.css';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => (
  <footer className="footer">
    <div className="footer-main">
      <div className="footer-left">
        <div className="footer-logo">
          <span>Foodieland<span className="dot">.</span></span>
        </div>
        <div className="footer-desc">
          <span>Lorem ipsum dolor sit amet, consecteturuipisicing elit,</span>
        </div>
      </div>
      <nav className="footer-nav">
        <a href="#recipes">Recipes</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
        <a href="#about">About us</a>
      </nav>
    </div>
    <div className="footer-bottom">
        <div></div>
      <div className="footer-copyright">
        © 2020 Flowbase. Powered by <span className="webflow">Webflow</span>
      </div>
      <div className="footer-social">
        <a href="#Facebook" aria-label="Facebook"><FaFacebookF /></a>
        <a href="#Twitter" aria-label="Twitter"><FaTwitter /></a>
        <a href="#Instagram" aria-label="Instagram"><FaInstagram /></a>
      </div>
    </div>
  </footer>
);

export default Footer;
