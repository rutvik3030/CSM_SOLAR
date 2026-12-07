import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <div className="col-md-6 col-lg-4 reveal">
      <div className="service-card d-flex flex-column">
        <img src={service.img} alt={service.title} loading="lazy" />
        <div className="p-4 d-flex flex-column flex-grow-1">
          <i className={`fas ${service.icon} fs-2 text-green mb-3`}></i>
          <h5 className="mb-2">{service.title}</h5>
          <p className="text-muted small flex-grow-1">{service.desc}</p>
          <Link to="/contact" className="btn btn-outline-solar btn-sm align-self-start mt-3">Learn More</Link>
        </div>
      </div>
    </div>
  );
}