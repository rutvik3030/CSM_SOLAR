import { useEffect } from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import { siteData } from '../data/siteData';
import { Link } from 'react-router-dom';

// Placeholder for calculators until we build them
import SavingsCalculator from '../components/SavingsCalculator';
import SystemRecommender from '../components/SystemRecommender';
import EMICalculator from '../components/EMICalculator';

export default function Home() {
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
    <>
      <Hero />

      {/* Company Intro */}
      <section className="section-padding" id="about">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 reveal">
              <h2 className="display-5 fw-bold mb-3">CSM Solartech India Pvt. Ltd.</h2>
              <p className="lead text-green mb-4">Professionally Managed Solar EPC Company Delivering High-Performance Solutions Across Maharashtra.</p>
              <p className="text-muted">CSM Solartech India Pvt. Ltd. (CIN: U42201PN2025PTC244555), established on 31 July 2025, is a professionally managed solar EPC company delivering high-performance solar power solutions across Maharashtra.</p>
              <p className="text-muted">We specialize in end-to-end solar installation and commissioning services for residential, commercial and industrial clients, enabling a seamless transition toward clean, reliable and cost-efficient renewable energy.</p>
              <div className="row mt-4 pt-3">
                <div className="col-6">
                  <div className="stat-number">5+</div>
                  <div className="text-muted small">Cities Served Across Maharashtra</div>
                </div>
                <div className="col-6">
                  <div className="stat-number">100%</div>
                  <div className="text-muted small">Commitment to Clean Energy</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 reveal">
              <div className="row g-4">
                {[
                  { icon: 'fa-drafting-compass', text: 'Site Analysis & Design' },
                  { icon: 'fa-boxes', text: 'Quality Procurement' },
                  { icon: 'fa-tools', text: 'Precision Installation' },
                  { icon: 'fa-check-circle', text: 'Testing & Commissioning' }
                ].map((item, idx) => (
                  <div className="col-6" key={idx}>
                    <div className="glass-card p-4 text-center h-100">
                      <i className={`fas ${item.icon} fs-2 text-green mb-3`}></i>
                      <h6 className="mb-0">{item.text}</h6>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-light-grey">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">Why Choose CSM Solartech?</h2>
            <p className="lead text-muted">Sustainable, Affordable & Reliable Solar Energy Solutions.</p>
          </div>
          <div className="row g-4">
            {[
              { icon: 'fa-piggy-bank', title: 'Cost Savings', desc: 'Reduce electricity bills with customized solar solutions for residential, commercial and industrial customers.' },
              { icon: 'fa-solar-panel', title: 'Solar EPC Solutions', desc: 'End-to-end solar project execution, including site analysis, customized design, quality procurement, precision installation and commissioning.' },
              { icon: 'fa-map-marker-alt', title: 'Maharashtra Expertise', desc: 'Strong operational presence in Pune, Satara, Karad, Kolhapur and Sangli/Miraj.' },
              { icon: 'fa-certificate', title: 'Quality Components', desc: 'High-performance solar systems designed for long-term efficiency, durability and reliability.' }
            ].map((feature, idx) => (
              <div className="col-md-6 col-lg-3 reveal" key={idx}>
                <div className="glass-card p-4 h-100">
                  <i className={`fas ${feature.icon} fs-2 text-green mb-3`}></i>
                  <h5>{feature.title}</h5>
                  <p className="text-muted small mb-0">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding" id="services">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">Our Solar EPC Services</h2>
            <p className="lead text-muted">Comprehensive Solar EPC Solutions Across Maharashtra.</p>
          </div>
          <div className="row g-4">
            {siteData.services.slice(0, 3).map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="text-center mt-5 reveal">
            <Link to="/services" className="btn btn-outline-solar">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Calculators Placeholder - We will build these next */}
      <SavingsCalculator />
      <SystemRecommender />
      <EMICalculator />

      {/* Process */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">From Sunlight to Savings: Our Process</h2>
          </div>
          <div className="row g-4">
            {[
              { num: '01', title: 'Consultation & Site Assessment', desc: 'Understand customer energy requirements and conduct detailed site analysis.' },
              { num: '02', title: 'Custom System Design', desc: 'Create customized solar solutions to maximize energy generation.' },
              { num: '03', title: 'Professional Installation', desc: 'Expert installation following safety and quality standards.' },
              { num: '04', title: 'Testing & Support', desc: 'Comprehensive testing, commissioning and ongoing maintenance support.' }
            ].map((step, idx) => (
              <div className="col-md-3 reveal text-center" key={idx}>
                <div className="glass-card p-4 h-100">
                  <div className="display-4 fw-bold text-green mb-2">{step.num}</div>
                  <h5 className="mb-3">{step.title}</h5>
                  <p className="text-muted small mb-0">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Presence */}
      <section className="section-padding bg-light-grey">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">Serving Across Maharashtra</h2>
          </div>
          <div className="row justify-content-center g-4">
            {['Pune', 'Satara', 'Karad', 'Kolhapur', 'Sangli/Miraj'].map((city, idx) => (
              <div className="col-md-2 col-4 text-center reveal" key={idx}>
                <div className="glass-card p-3">
                  <i className="fas fa-city fs-2 text-green mb-2"></i>
                  <p className="mb-0 fw-semibold">{city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section-padding" id="projects">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <h2 className="display-5 fw-bold">Our Successful Solar Projects</h2>
          </div>
          <div className="row g-4">
            {siteData.projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center mt-5 reveal">
            <Link to="/projects" className="btn btn-outline-solar">View All Projects</Link>
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />
    </>
  );
}