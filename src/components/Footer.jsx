import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="footer position-relative overflow-hidden">
      
      {/* Decorative Background Glow */}
      <div className="position-absolute top-0 start-50 translate-middle-x bg-lime rounded-circle" 
           style={{ width: '800px', height: '800px', filter: 'blur(200px)', opacity: 0.05, zIndex: 0, pointerEvents: 'none' }}>
      </div>

      <div className="container position-relative z-1">
        <div className="row g-5 pb-5">
          
          {/* Company Info */}
          <div className="col-lg-4">
            <Link to="/" className="text-white text-decoration-none d-inline-block mb-3">
              <h3 className="fw-bold mb-0" style={{ letterSpacing: '-0.5px' }}>
                CSM<span style={{ color: '#B5D936' }}>Solar</span>
              </h3>
            </Link>
            <p className="small text-light opacity-75 mb-4" style={{ lineHeight: '1.8' }}>
              A professionally managed solar EPC company delivering high-performance solar power solutions across Maharashtra. We specialize in end-to-end solar installation and commissioning services for residential, commercial and industrial clients.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="social-btn"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-btn"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-btn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          {/* Useful Links */}
          <div className="col-lg-2 col-md-4">
            <h6 className="text-white mb-4 text-uppercase fw-bold" style={{ letterSpacing: '1px', fontSize: '0.85rem' }}>
              Useful Links
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-3 small footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="col-lg-2 col-md-4">
            <h6 className="text-white mb-4 text-uppercase fw-bold" style={{ letterSpacing: '1px', fontSize: '0.85rem' }}>
              Our Services
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-3 small footer-links">
              <li><Link to="/services">Solar EPC Solutions</Link></li>
              <li><Link to="/services">Residential Solar</Link></li>
              <li><Link to="/services">Commercial Solar</Link></li>
              <li><Link to="/services">Industrial Solar</Link></li>
              <li><Link to="/services">Solar Maintenance</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="col-lg-4 col-md-4">
            <h6 className="text-white mb-4 text-uppercase fw-bold" style={{ letterSpacing: '1px', fontSize: '0.85rem' }}>
              Get in Touch
            </h6>
            <ul className="list-unstyled small text-light opacity-75 d-flex flex-column gap-3 mb-4">
              <li className="d-flex">
                <i className="fas fa-map-marker-alt text-lime me-3 mt-1"></i>
                <span>{siteData.address}</span>
              </li>
              <li className="d-flex">
                <i className="fas fa-phone-alt text-lime me-3 mt-1"></i>
                <a href={`tel:${siteData.phone}`} className="text-light text-decoration-none hover-lime">{siteData.phone}</a>
              </li>
              <li className="d-flex">
                <i className="fas fa-envelope text-lime me-3 mt-1"></i>
                <a href={`mailto:${siteData.email}`} className="text-light text-decoration-none hover-lime">{siteData.email}</a>
              </li>
            </ul>

            {/* Newsletter Form */}
            <div className="input-group mb-3 shadow-sm rounded-pill overflow-hidden bg-white bg-opacity-10 border border-light border-opacity-25">
              <input type="email" className="form-control bg-transparent border-0 text-white shadow-none small px-3" placeholder="Subscribe to Newsletter" aria-label="Email" />
              <button className="btn btn-solar rounded-pill m-1 px-3 py-1" type="button">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
        
        <hr className="border-light opacity-25" />
        
        {/* Bottom Bar */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small text-light opacity-75 pb-2">
          <div className="mb-2 mb-md-0">
            &copy; {new Date().getFullYear()} CSM Solartech India Pvt. Ltd. All Rights Reserved.
          </div>
          <div className="d-flex gap-3" style={{ fontSize: '0.75rem' }}>
            <span>CIN: {siteData.cin}</span>
            <span className="d-none d-md-inline">|</span>
            <span>GST: {siteData.gst}</span>
          </div>
        </div>
      </div>

      {/* Component Scoped CSS */}
      <style>{`
        /* CHANGE FOOTER BACKGROUND COLOR HERE */
        .footer {
          background-color: #123D32; /* Forest Green. Change to #0a241c for darker, or #17221D for charcoal */
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
        }
        .footer-links a:hover {
          color: #B5D936;
          transform: translateX(5px);
        }
        .social-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.1);
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .social-btn:hover {
          background: #B5D936;
          color: #123D32;
          transform: translateY(-3px);
          border-color: #B5D936;
          box-shadow: 0 10px 20px rgba(181, 217, 54, 0.2);
        }
        .hover-lime {
          transition: color 0.3s ease;
        }
        .hover-lime:hover {
          color: #B5D936 !important;
        }
        .form-control::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </footer>
  );
}