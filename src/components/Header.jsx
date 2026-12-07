import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteData } from '../data/siteData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [location.pathname]);

  // Check if link is active
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-forest text-light py-2 d-none d-md-block" style={{ fontSize: '0.85rem' }}>
        <div className="container d-flex justify-content-between align-items-center">
          <div><i className="far fa-clock me-2"></i> {siteData.hours}</div>
          <div className="d-flex align-items-center">
            <a href={`mailto:${siteData.email}`} className="text-lime text-decoration-none me-3">
              <i className="far fa-envelope me-1"></i> {siteData.email}
            </a>
            <a href="#" className="text-lime me-2"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="text-lime me-2"><i className="fab fa-instagram"></i></a>
            <a href="#" className="text-lime"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar navbar-expand-lg navbar-main sticky-top ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          {/* Logo */}
          <Link className="navbar-brand" to="/" style={{ fontWeight: 800, fontSize: '1.6rem', color: '#123D32', letterSpacing: '-0.5px' }}>
            CSM<span style={{ color: '#16834A' }}>Solar</span>
          </Link>
          
          {/* Premium Mobile Toggle Button (d-lg-none hides it on desktop) */}
          <button 
            className="navbar-toggler border-0 shadow-none p-2 rounded-circle d-flex align-items-center justify-content-center d-lg-none" 
            type="button" 
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ 
              backgroundColor: menuOpen ? '#123D32' : '#EEF2EE', 
              width: '45px', 
              height: '45px',
              transition: 'all 0.3s ease'
            }}
          >
            <i className={`fas ${menuOpen ? 'fa-times text-lime' : 'fa-bars text-forest'} fs-5`}></i>
          </button>

          {/* Navbar Links (Mobile & Desktop) */}
          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto align-items-center mt-3 mt-lg-0" 
                style={{ 
                  backgroundColor: menuOpen ? '#F8FAF7' : 'transparent',
                  borderRadius: menuOpen ? '16px' : '0',
                  padding: menuOpen ? '20px' : '0',
                  boxShadow: menuOpen ? '0 10px 30px rgba(0,0,0,0.1)' : 'none',
                  marginTop: menuOpen ? '15px' : '0',
                  width: menuOpen ? '100%' : 'auto'
                }}>
              
              <li className="nav-item w-100 text-center text-lg-start mb-2 mb-lg-0">
                <Link className={`nav-link ${isActive('/')}`} to="/">Home</Link>
              </li>
              <li className="nav-item w-100 text-center text-lg-start mb-2 mb-lg-0">
                <Link className={`nav-link ${isActive('/about')}`} to="/about">About Us</Link>
              </li>
              <li className="nav-item w-100 text-center text-lg-start mb-2 mb-lg-0">
                <Link className={`nav-link ${isActive('/services')}`} to="/services">Services</Link>
              </li>
              <li className="nav-item w-100 text-center text-lg-start mb-2 mb-lg-0">
                <Link className={`nav-link ${isActive('/projects')}`} to="/projects">Projects</Link>
              </li>
              <li className="nav-item w-100 text-center text-lg-start mb-2 mb-lg-0">
                <Link className={`nav-link ${isActive('/contact')}`} to="/contact">Contact</Link>
              </li>
              
              {/* Quote Button */}
              <li className="nav-item w-100 mt-3 mt-lg-0 ms-lg-3">
                <Link className="btn btn-solar w-100 px-4" to="/contact">Get Free Quote</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}