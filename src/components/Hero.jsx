import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  { heading: "Powering India's Future With Intelligent Solar Energy", sub: "Complete Solar EPC Solutions for Residential, Commercial and Industrial Customers Across Maharashtra." },
  { heading: "End-to-End Solar Installation", sub: "Harvesting the Power of the Sun." },
  { heading: "Residential & Commercial Solar Solutions", sub: "Clean Energy for Everyone." }
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Preloader timer (2 seconds)
  useEffect(() => {
    const loaderTimer = setTimeout(() => setLoading(false), 10);
    return () => clearTimeout(loaderTimer);
  }, []);

  // Slide rotation timer
  useEffect(() => {
    if (loading) return; // Don't start slider until loader finishes
    const slideTimer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000); // 6 seconds per slide
    return () => clearInterval(slideTimer);
  }, [loading]);

  return (
    <>
      {/* Premium Preloader */}
      <div 
        className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center"
        style={{
          background: '#123D32',
          zIndex: 9999,
          transition: 'opacity 0.6s ease, visibility 0.6s ease',
          opacity: loading ? 1 : 0,
          visibility: loading ? 'visible' : 'hidden'
        }}
      >
        <div className="spinner-border" role="status" style={{ color: '#B5D936', width: '3rem', height: '3rem', borderWidth: '0.25em' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="mt-4 text-white fw-bold" style={{ letterSpacing: '2px' }}>CSM SOLARTECH</h4>
        <p className="text-lime small">Powering the Future</p>
      </div>

      {/* Hero Section */}
      <section 
        className="hero position-relative d-flex align-items-center" 
        style={{
          minHeight: '100vh',
          background: `linear-gradient(135deg, rgba(18,61,50,0.92) 0%, rgba(18,61,50,0.75) 100%), url('https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80') center/cover no-repeat`,
          color: '#fff',
          overflow: 'hidden'
        }}
      >
        {/* Animated Background Zoom (Ken Burns Effect) */}
        <style>{`
          @keyframes zoomBg {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
          }
          .animated-bg {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: url('https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80') center/cover no-repeat;
            z-index: 0;
            animation: zoomBg 20s infinite alternate linear;
          }
          .hero-overlay {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(135deg, rgba(18,61,50,0.95) 0%, rgba(18,61,50,0.65) 100%);
            z-index: 1;
          }
          .hero-content {
            position: relative;
            z-index: 2;
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-up {
            animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
          }
          .delay-1 { animation-delay: 0.1s; }
          .delay-2 { animation-delay: 0.3s; }
          .delay-3 { animation-delay: 0.5s; }
          @keyframes bounce {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(-12px); }
          }
        `}</style>

        <div className="animated-bg"></div>
        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <div className="row">
            <div className="col-lg-8">
              
              {/* Glassmorphism Badge */}
              <div 
                key={`badge-${index}`} 
                className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-4 animate-slide-up delay-1"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}
              >
                <span className="badge bg-lime text-forest rounded-pill">NEW</span>
                <span className="small fw-semibold text-white">Premium Solar EPC Company</span>
              </div>

              {/* Animated Heading */}
              <div style={{ minHeight: '180px' }}>
                <h1 key={`heading-${index}`} className="display-3 fw-bold mb-4 animate-slide-up delay-2" style={{ lineHeight: '1.1' }}>
                  {slides[index].heading.split(' ').map((word, i) => (
                    <span key={i} style={{ display: 'inline-block' }}>
                      {word}&nbsp;
                    </span>
                  ))}
                </h1>
                <p key={`sub-${index}`} className="lead fs-4 opacity-75 mb-4 animate-slide-up delay-3" style={{ maxWidth: '700px' }}>
                  {slides[index].sub}
                </p>
              </div>

              {/* Buttons */}
              <div key={`buttons-${index}`} className="d-flex flex-wrap gap-3 mt-4 animate-slide-up delay-3">
                <Link to="/contact" className="btn btn-solar btn-lg px-5">
                  Get Free Consultation
                </Link>
                <a href="#calculator" className="btn btn-outline-solar btn-lg px-5" style={{ borderColor: '#B5D936', color: '#B5D936', backgroundColor: 'rgba(181, 217, 54, 0.1)' }}>
                  Calculate Solar Savings
                </a>
              </div>
              
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4 hero-content" style={{ animation: 'bounce 2s infinite' }}>
          <a href="#about" className="text-lime fs-3 text-decoration-none"><i className="fas fa-chevron-down"></i></a>
        </div>
      </section>
    </>
  );
}