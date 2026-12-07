import { siteData } from '../data/siteData';

export default function FAQ() {
  return (
    <section className="section-padding bg-light-grey">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <h2 className="display-5 fw-bold">Have Questions About Solar?</h2>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="accordion reveal" id="faqAccordion">
              {siteData.faqs.map((faq, idx) => (
                <div className="accordion-item" key={idx}>
                  <h2 className="accordion-header">
                    <button 
                      className={`accordion-button ${idx !== 0 ? 'collapsed' : ''}`} 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target={`#faq${idx}`}
                    >
                      {faq.q}
                    </button>
                  </h2>
                  <div id={`faq${idx}`} className={`accordion-collapse collapse ${idx === 0 ? 'show' : ''}`} data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}