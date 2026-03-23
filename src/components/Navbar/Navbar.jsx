// Component thanh dieu huong chinh
import { useState } from 'react';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { NAV_LINKS } from '../../constants';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#vision');

  // Xu ly click menu item
  const handleNavClick = (href) => {
    setActiveLink(href);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar" id="navbar">
      <div className="navbar__inner container">
        {/* Logo */}
        <a href="#" className="navbar__logo font-headline">
          VM2D-ev
        </a>

        {/* Menu desktop */}
        <div className="navbar__links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link ${activeLink === link.href ? 'navbar__link--active' : ''}`}
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Nut CTA va hamburger */}
        <div className="navbar__actions">
          <button className="btn btn-nav" id="nav-contact-btn">
            Contact Us
          </button>
          <button
            className="navbar__hamburger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            id="nav-hamburger"
          >
            {isMenuOpen ? <HiX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <div className="navbar__mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__mobile-link ${activeLink === link.href ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
