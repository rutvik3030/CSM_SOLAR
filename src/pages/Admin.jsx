import { useState, useEffect } from 'react';

export default function Admin() {
  const [enquiries, setEnquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('enquiries');

  useEffect(() => {
    setEnquiries(JSON.parse(localStorage.getItem('enquiries') || '[]'));
    setBookings(JSON.parse(localStorage.getItem('surveyBookings') || '[]'));
  }, []);

  const clearData = (key) => {
    if (window.confirm('Are you sure you want to clear this data?')) {
      localStorage.removeItem(key);
      if (key === 'enquiries') setEnquiries([]);
      if (key === 'surveyBookings') setBookings([]);
    }
  };

  return (
    <div className="bg-light-grey section-padding" style={{ minHeight: '80vh' }}>
      <div className="container">
        <h2 className="mb-4 fw-bold">Admin Dashboard (Local Storage)</h2>
        <p className="text-muted mb-4">This is a frontend-only admin view. Data is saved in your browser's local storage for demonstration purposes.</p>

        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'enquiries' ? 'active' : ''}`} onClick={() => setActiveTab('enquiries')}>
              Enquiries ({enquiries.length})
            </button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
              Survey Bookings ({bookings.length})
            </button>
          </li>
        </ul>

        {activeTab === 'enquiries' && (
          <div className="bg-white p-4 rounded-4 shadow-sm">
            <div className="d-flex justify-content-between mb-3">
              <h5 className="mb-0">Recent Enquiries</h5>
              <button className="btn btn-sm btn-outline-danger" onClick={() => clearData('enquiries')}>Clear All</button>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Type</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.length === 0 ? <tr><td colSpan="6" className="text-center text-muted">No enquiries yet.</td></tr> : 
                    enquiries.map(e => (
                      <tr key={e.id}>
                        <td className="small text-muted">{e.dateSubmitted}</td>
                        <td className="fw-semibold">{e.name}</td>
                        <td>{e.phone}</td>
                        <td>{e.city}</td>
                        <td><span className="badge bg-secondary">{e.customerType}</span></td>
                        <td className="small text-truncate" style={{ maxWidth: '200px' }}>{e.message}</td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bg-white p-4 rounded-4 shadow-sm">
            <div className="d-flex justify-content-between mb-3">
              <h5 className="mb-0">Site Survey Bookings</h5>
              <button className="btn btn-sm btn-outline-danger" onClick={() => clearData('surveyBookings')}>Clear All</button>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Date Submitted</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Preferred Date</th>
                    <th>Time Slot</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? <tr><td colSpan="6" className="text-center text-muted">No bookings yet.</td></tr> : 
                    bookings.map(b => (
                      <tr key={b.id}>
                        <td className="small text-muted">{b.dateSubmitted}</td>
                        <td className="fw-semibold">{b.name}</td>
                        <td>{b.phone}</td>
                        <td>{b.city}</td>
                        <td>{b.date}</td>
                        <td><span className="badge bg-success">{b.timeSlot}</span></td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}