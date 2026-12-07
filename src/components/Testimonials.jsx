import { siteData } from '../data/siteData';

export default function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <h2 className="display-5 fw-bold">What Our Clients Say</h2>
        </div>
        <div className="row g-4">
          {siteData.testimonials.map((t) => (
            <div className="col-md-4 reveal" key={t.id}>
              <div className="testimonial-card d-flex flex-column">
                <div className="mb-3">
                  {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star star"></i>)}
                </div>
                <p className="fst-italic flex-grow-1">"{t.text}"</p>
                <div>
                  <p className="fw-bold mb-0">{t.author}</p>
                  <p className="text-muted small mb-0">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}