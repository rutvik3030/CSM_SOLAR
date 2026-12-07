import { useState } from 'react';

export default function SurveyBooking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save to localStorage for Admin view
    const formData = new FormData(e.target);
    const booking = Object.fromEntries(formData);
    booking.id = Date.now();
    booking.dateSubmitted = new Date().toLocaleString();
    
    const existing = JSON.parse(localStorage.getItem('surveyBookings') || '[]');
    localStorage.setItem('surveyBookings', JSON.stringify([...existing, booking]));
    
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="calculator-card reveal mb-5">
      <h3 className="mb-4">Book Your Free Solar Site Survey</h3>
      {submitted ? (
        <div className="alert alert-success">
          <i className="fas fa-check-circle me-2"></i>
          <strong>Booking Received!</strong> Our team will contact you shortly to confirm your site survey.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label">Full Name</label><input type="text" name="name" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Phone Number</label><input type="tel" name="phone" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Email Address</label><input type="email" name="email" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Property Type</label>
              <select name="propertyType" className="form-select" required>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
              </select>
            </div>
            <div className="col-md-6"><label className="form-label">City</label><input type="text" name="city" className="form-control" required /></div>
            <div className="col-md-6"><label className="form-label">Preferred Date</label><input type="date" name="date" className="form-control" required /></div>
            <div className="col-12"><label className="form-label">Complete Address</label><textarea name="address" className="form-control" rows="2" required></textarea></div>
            <div className="col-md-6"><label className="form-label">Preferred Time Slot</label>
              <select name="timeSlot" className="form-select" required>
                <option value="9-11">9 AM – 11 AM</option>
                <option value="11-1">11 AM – 1 PM</option>
                <option value="2-4">2 PM – 4 PM</option>
                <option value="4-6">4 PM – 6 PM</option>
              </select>
            </div>
            <div className="col-md-6"><label className="form-label">Additional Requirements</label><input type="text" name="notes" className="form-control" /></div>
            <div className="col-12"><button type="submit" className="btn btn-solar w-100">Book Site Survey</button></div>
          </div>
        </form>
      )}
    </div>
  );
}