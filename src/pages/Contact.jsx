import { useState, useEffect } from 'react';
import { siteData } from '../data/siteData';

export default function Contact() {
  const [activeTab, setActiveTab] = useState('enquiry'); // 'enquiry' or 'survey'
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    data.id = Date.now();
    data.dateSubmitted = new Date().toLocaleString();
    data.type = activeTab === 'enquiry' ? 'Quick Enquiry' : 'Site Survey Booking';

    // Save to localStorage for the Admin Dashboard
    const storageKey = activeTab === 'enquiry' ? 'enquiries' : 'surveyBookings';
    const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
    localStorage.setItem(storageKey, JSON.stringify([...existing, data]));
    
    setSubmitted(true);
    e.target.reset();
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-warm">
      {/* Hero Section */}
      <section className="position-relative d-flex align-items-center" style={{
        minHeight: '40vh',
        background: `linear-gradient(135deg, rgba(18,61,50,0.95) 0%, rgba(18,61,50,0.85) 100%), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80') center/cover no-repeat`,
        color: '#fff',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
        <div className="container text-center">
          <h1 className="display-3 fw-bold mb-3">Let's Build Your Solar Future</h1>
          <p className="lead fs-4 opacity-75 mx-auto" style={{ maxWidth: '700px' }}>
            Talk to us about how we can help you reduce energy costs and carbon emissions.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container">
          <div className="row g-5">
            
            {/* Left Column: Consolidated Form */}
            <div className="col-lg-7 reveal">
              <div className="calculator-card">
                {/* Tabs */}
                <div className="d-flex mb-4 border-bottom pb-3 gap-3">
                  <button 
                    className={`btn ${activeTab === 'enquiry' ? 'btn-solar' : 'btn-outline-solar'} rounded-pill px-4`}
                    onClick={() => { setActiveTab('enquiry'); setSubmitted(false); }}
                  >
                    Quick Enquiry
                  </button>
                  <button 
                    className={`btn ${activeTab === 'survey' ? 'btn-solar' : 'btn-outline-solar'} rounded-pill px-4`}
                    onClick={() => { setActiveTab('survey'); setSubmitted(false); }}
                  >
                    Book Site Survey
                  </button>
                </div>

                {submitted && (
                  <div className="alert alert-success d-flex align-items-center mb-4">
                    <i className="fas fa-check-circle fs-4 me-3"></i>
                    <div>
                      <strong>Request Received!</strong><br/>
                      <span className="small">Our team will contact you shortly.</span>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Common Fields */}
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input type="text" name="name" className="form-control" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <input type="tel" name="phone" className="form-control" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email Address</label>
                      <input type="email" name="email" className="form-control" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">City</label>
                      <input type="text" name="city" className="form-control" required />
                    </div>
                  </div>

                  {/* Enquiry Specific Fields */}
                  {activeTab === 'enquiry' && (
                    <>
                      <div className="row g-3 mb-3">
                        <div className="col-md-6">
                          <label className="form-label">Customer Type</label>
                          <select name="customerType" className="form-select" required>
                            <option value="Residential">Residential</option>
                            <option value="Commercial">Commercial</option>
                            <option value="Industrial">Industrial</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Monthly Electricity Bill (₹)</label>
                          <input type="number" name="bill" className="form-control" placeholder="e.g. 5000" />
                        </div>
                        <div className="col-12">
                          <label className="form-label">Required Solar Capacity (Optional)</label>
                          <input type="text" name="capacity" className="form-control" placeholder="e.g. 5 kW" />
                        </div>
                      </div>
                      <div className="mb-4">
                        <label className="form-label">Tell Us About Your Solar Requirements</label>
                        <textarea name="message" className="form-control" rows="4" required placeholder="I want to install solar panels for my home..."></textarea>
                      </div>
                    </>
                  )}

                  {/* Survey Specific Fields */}
                  {activeTab === 'survey' && (
                    <>
                      <div className="row g-3 mb-3">
                        <div className="col-md-6">
                          <label className="form-label">Property Type</label>
                          <select name="propertyType" className="form-select" required>
                            <option value="Residential">Residential</option>
                            <option value="Commercial">Commercial</option>
                            <option value="Industrial">Industrial</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Preferred Date</label>
                          <input type="date" name="date" className="form-control" required />
                        </div>
                        <div className="col-12">
                          <label className="form-label">Complete Address</label>
                          <textarea name="address" className="form-control" rows="2" required placeholder="House/Plot No, Street, Area..."></textarea>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Preferred Time Slot</label>
                          <select name="timeSlot" className="form-select" required>
                            <option value="9-11">9 AM – 11 AM</option>
                            <option value="11-1">11 AM – 1 PM</option>
                            <option value="2-4">2 PM – 4 PM</option>
                            <option value="4-6">4 PM – 6 PM</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Additional Requirements</label>
                          <input type="text" name="notes" className="form-control" placeholder="Optional notes" />
                        </div>
                      </div>
                    </>
                  )}

                  <button type="submit" className="btn btn-solar btn-lg w-100 mt-2">
                    {activeTab === 'enquiry' ? 'Request Free Consultation' : 'Book Free Site Survey'}
                  </button>
                </form>
              </div>
            </div>
            
            {/* Right Column: Info & Map */}
            <div className="col-lg-5 reveal">
              <div className="glass-card p-4 mb-4 bg-white">
                <h4 className="mb-4 fw-bold">Contact Information</h4>
                
                <div className="d-flex mb-3">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '45px', height: '45px', flexShrink: 0 }}>
                    <i className="fas fa-phone-alt text-green"></i>
                  </div>
                  <div>
                    <h6 className="mb-1 fw-semibold">Call Us</h6>
                    <a href={`tel:${siteData.phone}`} className="text-decoration-none text-muted">{siteData.phone}</a>
                  </div>
                </div>

                <div className="d-flex mb-3">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '45px', height: '45px', flexShrink: 0 }}>
                    <i className="fas fa-envelope text-green"></i>
                  </div>
                  <div>
                    <h6 className="mb-1 fw-semibold">Email Us</h6>
                    <a href={`mailto:${siteData.email}`} className="text-decoration-none text-muted">{siteData.email}</a>
                  </div>
                </div>

                <div className="d-flex mb-3">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '45px', height: '45px', flexShrink: 0 }}>
                    <i className="fas fa-map-marker-alt text-green"></i>
                  </div>
                  <div>
                    <h6 className="mb-1 fw-semibold">Visit Us</h6>
                    <p className="text-muted small mb-0">{siteData.address}</p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '45px', height: '45px', flexShrink: 0 }}>
                    <i className="far fa-clock text-green"></i>
                  </div>
                  <div>
                    <h6 className="mb-1 fw-semibold">Business Hours</h6>
                    <p className="text-muted small mb-0">{siteData.hours}<br/>Sunday: Closed</p>
                  </div>
                </div>
                
                <a href={`https://wa.me/${siteData.whatsapp}`} className="btn btn-solar w-100" target="_blank" rel="noreferrer">
                  <i className="fab fa-whatsapp me-2"></i> Chat on WhatsApp
                </a>
              </div>

              {/* Map Embed */}
              <div className="glass-card overflow-hidden p-0 mb-4 bg-white" style={{ height: '250px' }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4518.972900243682!2d74.17835147577757!3d17.28521890573914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1824f25efddf3%3A0xe21eda613c916745!2sShaniwar%20Peth%20Main%20Rd%2C%20Mangalwar%20Peth%2C%20Karad%2C%20Maharashtra%20415110!5e1!3m2!1sen!2sin!4v1796640186981!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="CSM Solartech Location"
                ></iframe>
              </div>
              
              {/* Registration Details */}
              <div className="glass-card p-4 bg-white">
                <h6 className="fw-bold mb-3">Registration Details</h6>
                <ul className="list-unstyled small text-muted mb-0">
                  <li className="mb-1">CIN: {siteData.cin}</li>
                  <li className="mb-1">PAN: {siteData.pan}</li>
                  <li className="mb-1">GST: {siteData.gst}</li>
                  <li>Udyam: {siteData.udyam}</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}