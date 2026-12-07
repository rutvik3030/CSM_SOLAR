import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { siteData } from '../data/siteData';

export default function Projects() {
  const [filter, setFilter] = useState('All');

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
  }, [filter]); // Re-run when filter changes so new cards animate in

  const filteredProjects = filter === 'All' 
    ? siteData.projects 
    : siteData.projects.filter(p => p.category === filter);

  return (
    <div className="bg-warm">
      {/* Hero Section */}
      <section className="position-relative d-flex align-items-center" style={{
        minHeight: '50vh',
        background: `linear-gradient(135deg, rgba(18,61,50,0.95) 0%, rgba(18,61,50,0.85) 100%), url('https://images.unsplash.com/photo-1559302999-6d3b4c9c9c1a?w=1600&q=80') center/cover no-repeat`,
        color: '#fff',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
        <div className="container text-center">
          <h1 className="display-3 fw-bold mb-3">Our Successful Projects</h1>
          <p className="lead fs-4 opacity-75 mx-auto" style={{ maxWidth: '700px' }}>
            Explore our portfolio of high-performance solar installations across Maharashtra.
          </p>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section-padding">
        <div className="container">
          
          {/* Filter Buttons Bar */}
          <div className="d-flex justify-content-center mb-5 reveal">
            <div className="glass-card p-2 d-flex flex-wrap justify-content-center gap-2 bg-white shadow-sm">
              {['All', 'Residential', 'Commercial', 'Industrial'].map(cat => (
                <button 
                  key={cat} 
                  className={`btn rounded-pill px-4 ${filter === cat ? 'btn-solar' : 'btn-light text-dark fw-semibold'}`}
                  onClick={() => setFilter(cat)}
                  style={{ border: filter === cat ? 'none' : '1px solid #EEF2EE' }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <div className="row g-4">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-5 reveal active">
              <i className="fas fa-folder-open fs-1 text-muted mb-3 opacity-50"></i>
              <h4 className="text-muted">No projects found</h4>
              <p className="text-muted">We haven't added any {filter.toLowerCase()} projects to this section yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Trust / Stats Section */}
      <section className="section-padding bg-light-grey">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-md-4 reveal">
              <h2 className="display-4 fw-bold text-green">5+</h2>
              <h5 className="fw-semibold">Cities Covered</h5>
              <p className="text-muted small">Pune, Satara, Karad, Kolhapur, Sangli/Miraj</p>
            </div>
            <div className="col-md-4 reveal">
              <h2 className="display-4 fw-bold text-green">100%</h2>
              <h5 className="fw-semibold">Quality Guarantee</h5>
              <p className="text-muted small">Using Tier-1 components and certified engineers.</p>
            </div>
            <div className="col-md-4 reveal">
              <h2 className="display-4 fw-bold text-green">EPC</h2>
              <h5 className="fw-semibold">Turnkey Solutions</h5>
              <p className="text-muted small">From design and procurement to commissioning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-forest text-center text-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 reveal">
              <h2 className="display-5 fw-bold mb-4">Want a Similar Installation?</h2>
              <p className="lead mb-5 opacity-75">
                Whether it's a residential rooftop or a large industrial plant, we have the expertise to deliver maximum ROI.
              </p>
              <Link to="/contact" className="btn btn-solar btn-lg px-5 py-3">Start Your Project</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}