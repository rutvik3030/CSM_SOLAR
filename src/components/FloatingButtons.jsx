import { useState, useEffect } from 'react';
import { siteData } from '../data/siteData';

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* WhatsApp Button */}
      <a 
        href={`https://wa.me/${siteData.whatsapp}?text=Hi%20CSM%20Solartech,%20I%20would%20like%20to%20enquire%20about%20solar%20solutions.`} 
        target="_blank" 
        rel="noreferrer" 
        className="floating-wa"
        aria-label="WhatsApp"
        style={{ textDecoration: 'none' }} 
      >
        <i className="fab fa-whatsapp"></i>
      </a>

      {/* Back to Top Button */}
      <button 
        className={`back-to-top ${showBackToTop ? 'show' : ''}`} 
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </>
  );
}