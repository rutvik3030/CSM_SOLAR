import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';

export default function About() {
  // Scroll reveal effect with stagger
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });
    
    reveals.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-warm" style={{ overflowX: 'hidden' }}>
      
      {/* Global CSS for About Page Animations */}
      <style>{`
        @keyframes floatCard {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        @keyframes heroZoom {
          0% { background-size: 100%; }
          100% { background-size: 110%; }
        }
        .animate-float {
          animation: floatCard 4s ease-in-out infinite;
        }
        .hero-about {
          background-size: 100%;
          animation: heroZoom 20s infinite alternate ease-in-out;
        }
        /* Staggering the reveal animations */
        .stagger-1 { transition-delay: 0.1s; }
        .stagger-2 { transition-delay: 0.25s; }
        .stagger-3 { transition-delay: 0.4s; }
        .stagger-4 { transition-delay: 0.55s; }
      `}</style>

      {/* Hero Section */}
      <section 
        className="position-relative d-flex align-items-center hero-about" 
        style={{
          minHeight: '60vh',
          background: `linear-gradient(135deg, rgba(18,61,50,0.95) 0%, rgba(18,61,50,0.85) 100%), url('https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80') center/cover no-repeat`,
          color: '#fff',
          paddingTop: '100px',
          paddingBottom: '100px'
        }}
      >
        <div className="container text-center position-relative z-2">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-4" 
               style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <span className="badge bg-lime text-forest rounded-pill">CSM</span>
            <span className="small fw-semibold text-white">Powering the Future</span>
          </div>
          <h1 className="display-3 fw-bold mb-4" style={{ textShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
            About CSM Solartech
          </h1>
          <p className="lead fs-4 opacity-75 mx-auto" style={{ maxWidth: '700px' }}>
            Driving Maharashtra's transition to clean, reliable, and cost-efficient renewable energy with intelligent solar solutions.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding position-relative">
        <div className="container">
          <div className="row align-items-center g-5">
            
            <div className="col-lg-6 reveal">
              <div className="d-inline-block bg-lime text-forest fw-bold px-3 py-1 rounded-pill mb-3" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>
                ESTABLISHED 2025
              </div>
              <h2 className="display-5 fw-bold mb-4">Professionally Managed Solar EPC Company</h2>
              <p className="text-muted lead mb-4" style={{ lineHeight: '1.8' }}>
                CSM Solartech India Pvt. Ltd. (CIN: {siteData.cin}) is a professionally managed solar EPC company delivering high-performance solar power solutions across Maharashtra.
              </p>
              <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                We specialize in end-to-end solar installation and commissioning services for residential, commercial and industrial clients, enabling a seamless transition toward clean, reliable and cost-efficient renewable energy.
              </p>
              
              {/* Animated Stats */}
              <div className="row mt-5 pt-4 border-top">
                <div className="col-6 reveal stagger-1">
                  <div className="stat-number">5+</div>
                  <div className="text-muted small fw-semibold">Cities Served Across Maharashtra</div>
                </div>
                <div className="col-6 reveal stagger-2">
                  <div className="stat-number">100%</div>
                  <div className="text-muted small fw-semibold">Commitment to Clean Energy</div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6 reveal stagger-2">
              <div className="position-relative pe-md-4 pb-md-4">
                {/* Background accent box */}
                <div className="position-absolute bg-lime rounded-4" 
                     style={{ top: '20px', left: '20px', width: '100%', height: '100%', zIndex: 0, opacity: 0.2 }}></div>
                
                <img 
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80" 
                  alt="Solar Panels" 
                  className="img-fluid rounded-4 shadow-lg position-relative z-1" 
                  style={{ border: '4px solid #fff' }}
                />
                
                {/* Floating Glass Card */}
                <div className="glass-card position-absolute p-4 shadow-lg d-none d-md-block animate-float" 
                     style={{ bottom: '10px', left: '-20px', zIndex: 2, maxWidth: '260px', background: 'rgba(255,255,255,0.9)' }}>
                  <div className="d-flex align-items-center mb-2">
                    <div className="bg-forest rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                      <i className="fas fa-solar-panel text-lime fs-5"></i>
                    </div>
                    <h6 className="fw-bold mb-0">High-Performance</h6>
                  </div>
                  <p className="text-muted small mb-0">Tier-1 solar panels and smart inverters for maximum efficiency and ROI.</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Core Values (Staggered Grid) */}
      <section className="section-padding bg-light-grey position-relative">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">Our Core Values</h2>
            <div className="d-flex justify-content-center align-items-center gap-2 mt-3">
              <div className="bg-green rounded-circle" style={{ width: '8px', height: '8px' }}></div>
              <div className="bg-green rounded-circle opacity-50" style={{ width: '8px', height: '8px' }}></div>
              <div className="bg-green rounded-circle opacity-25" style={{ width: '8px', height: '8px' }}></div>
            </div>
            <p className="lead text-muted mt-3">The principles that drive our engineering and service excellence.</p>
          </div>
          
          <div className="row g-4">
            {[
              { icon: 'fa-handshake', title: 'Trust & Transparency', desc: 'We believe in clear communication, honest pricing, and building lasting relationships with our clients.' },
              { icon: 'fa-award', title: 'Engineering Excellence', desc: 'Our team uses advanced technology and best practices to design and install high-performance solar systems.' },
              { icon: 'fa-leaf', title: 'Sustainability', desc: 'We are committed to reducing carbon footprints and promoting clean, renewable energy across India.' },
              { icon: 'fa-headset', title: 'Customer Support', desc: 'From initial consultation to post-installation maintenance, we are always available to support you.' }
            ].map((val, idx) => (
              <div className={`col-md-6 col-lg-3 reveal stagger-${idx + 1}`} key={idx}>
                <div className="glass-card p-4 h-100 text-center border-0 value-card" style={{ background: '#fff', transition: 'all 0.4s ease' }}>
                  <div className="d-inline-flex align-items-center justify-content-center bg-light rounded-circle mb-4 icon-wrapper" 
                       style={{ width: '80px', height: '80px', transition: 'all 0.4s ease' }}>
                    <i className={`fas ${val.icon} fs-2 text-green`}></i>
                  </div>
                  <h5 className="fw-bold">{val.title}</h5>
                  <p className="text-muted small mb-0">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* CSS for hover effect on values */}
        <style>{`
          .value-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 30px 60px rgba(18,61,50,0.12) !important;
          }
          .value-card:hover .icon-wrapper {
            background-color: #123D32 !important;
          }
          .value-card:hover .icon-wrapper i {
            color: #B5D936 !important;
          }
        `}</style>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-forest text-center text-white position-relative overflow-hidden">
        {/* Decorative Background Glow */}
        <div className="position-absolute top-50 start-50 translate-middle bg-lime rounded-circle" 
             style={{ width: '600px', height: '600px', filter: 'blur(150px)', opacity: 0.1, zIndex: 0 }}></div>
             
        <div className="container position-relative z-1">
          <div className="row justify-content-center">
            <div className="col-lg-8 reveal">
              <h2 className="display-5 fw-bold mb-4">Ready to Switch to Solar?</h2>
              <p className="lead mb-5 opacity-75">
                Join the clean energy revolution. Get a free site survey and a customized savings plan for your property today.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/contact" className="btn btn-solar btn-lg px-5 py-3">Book Your Free Site Survey</Link>
                <Link to="/projects" className="btn btn-outline-solar btn-lg px-5 py-3" style={{ borderColor: '#B5D936', color: '#B5D936' }}>
                  View Our Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}