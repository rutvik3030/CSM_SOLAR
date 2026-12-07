import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { siteData } from '../data/siteData';

export default function Services() {
  // Scroll reveal effect
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-warm">
      {/* Hero Section */}
      <section className="position-relative d-flex align-items-center" style={{
        minHeight: '50vh',
        background: `linear-gradient(135deg, rgba(18,61,50,0.95) 0%, rgba(18,61,50,0.85) 100%), url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1600&q=80') center/cover no-repeat`,
        color: '#fff',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
        <div className="container text-center">
          <h1 className="display-3 fw-bold mb-3">Our Solar EPC Services</h1>
          <p className="lead fs-4 opacity-75 mx-auto" style={{ maxWidth: '700px' }}>
            Comprehensive Solar EPC Solutions Across Maharashtra. From design to commissioning.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">What We Offer</h2>
            <p className="lead text-muted">End-to-end solar solutions tailored for your specific needs.</p>
          </div>
          <div className="row g-4">
            {siteData.services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="section-padding bg-light-grey">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4 reveal">
              <div className="glass-card p-4 h-100 bg-white">
                <i className="fas fa-shield-alt fs-1 text-green mb-3"></i>
                <h5 className="fw-bold">Tier-1 Components</h5>
                <p className="text-muted small mb-0">We only use high-efficiency solar panels and smart inverters from top global brands.</p>
              </div>
            </div>
            <div className="col-md-4 reveal">
              <div className="glass-card p-4 h-100 bg-white">
                <i className="fas fa-hard-hat fs-1 text-green mb-3"></i>
                <h5 className="fw-bold">Certified Engineers</h5>
                <p className="text-muted small mb-0">Our installation team is fully certified, ensuring safety and precision on every project.</p>
              </div>
            </div>
            <div className="col-md-4 reveal">
              <div className="glass-card p-4 h-100 bg-white">
                <i className="fas fa-tools fs-1 text-green mb-3"></i>
                <h5 className="fw-bold">5-Year Workmanship Warranty</h5>
                <p className="text-muted small mb-0">We stand by our installations with a comprehensive workmanship warranty.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">How We Work</h2>
            <p className="lead text-muted">A transparent, step-by-step process from consultation to commissioning.</p>
          </div>
          <div className="row g-4">
            {[
              { num: '01', title: 'Consultation & Site Assessment', desc: 'We analyze your energy needs and evaluate your rooftop for optimal solar potential.' },
              { num: '02', title: 'Custom System Design', desc: 'Our engineers design a high-performance solar system tailored to your property.' },
              { num: '03', title: 'Professional Installation', desc: 'Certified technicians install your system with precision, safety, and zero hassle.' },
              { num: '04', title: 'Testing & Support', desc: 'We commission the system, guide you on monitoring, and provide ongoing maintenance.' }
            ].map((step, idx) => (
              <div className="col-md-6 col-lg-3 reveal" key={idx}>
                <div className="glass-card p-4 h-100 position-relative overflow-hidden bg-white">
                  <div className="display-3 fw-bold text-light position-absolute" style={{ right: '10px', bottom: '-10px', opacity: 0.5, zIndex: 0 }}>
                    {step.num}
                  </div>
                  <div className="position-relative z-1">
                    <div className="d-inline-flex align-items-center justify-content-center bg-forest text-lime rounded-circle mb-3" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
                      {step.num}
                    </div>
                    <h5 className="fw-bold mb-2">{step.title}</h5>
                    <p className="text-muted small mb-0">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-forest text-center text-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 reveal">
              <h2 className="display-5 fw-bold mb-4">Ready to Go Solar?</h2>
              <p className="lead mb-5 opacity-75">
                Get a free site survey and a customized proposal for your home or business. Start saving on electricity bills today.
              </p>
              <Link to="/contact" className="btn btn-solar btn-lg px-5 py-3 me-3">Get Free Quote</Link>
              <a href={`tel:${siteData.phone}`} className="btn btn-outline-solar btn-lg px-5 py-3" style={{ borderColor: '#B5D936', color: '#B5D936' }}>
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}