import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const enquiry = Object.fromEntries(formData);
    enquiry.id = Date.now();
    enquiry.dateSubmitted = new Date().toLocaleString();
    
    const existing = JSON.parse(localStorage.getItem('enquiries') || '[]');
    localStorage.setItem('enquiries', JSON.stringify([...existing, enquiry]));
    
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="calculator-card reveal mb-5">
      <h3 className="mb-4">Request Free Consultation</h3>
      {submitted ? (
        <div className="alert alert-success">
          <i className="fas fa-check-circle me-2"></i>
          <strong>Thank you!</strong> Your request has been submitted. We will contact you shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label">Your Name</label><input type="text" name="name" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Email Address</label><input type="email" name="email" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Phone Number</label><input type="tel" name="phone" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Customer Type</label>
              <select name="customerType" className="form-select" required>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
              </select>
            </div>
            <div className="col-md-6"><label className="form-label">City</label><input type="text" name="city" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Monthly Bill (₹)</label><input type="number" name="bill" className="form-control" /></div>
            <div className="col-md-6"><label className="form-label">Required Capacity</label><input type="text" name="capacity" className="form-control" placeholder="e.g. 5 kW" /></div>
            <div className="col-12"><label className="form-label">Tell Us About Your Requirements</label><textarea name="message" className="form-control" rows="3" required></textarea></div>
            <div className="col-12"><button type="submit" className="btn btn-solar btn-lg w-100">Submit Enquiry</button></div>
          </div>
        </form>
      )}
    </div>
  );
}