export default function ProjectCard({ project }) {
  return (
    <div className="col-md-4 reveal">
      <div className="service-card d-flex flex-column">
        <img src={project.img} alt={project.title} loading="lazy" />
        <div className="p-4 d-flex flex-column flex-grow-1">
          <h5 className="mb-2">{project.title}</h5>
          <p className="text-green fw-bold mb-1">{project.capacity} · {project.year}</p>
          <p className="text-muted small flex-grow-1 mb-3">{project.desc}</p>
          <button className="btn btn-outline-solar btn-sm align-self-start mt-auto">View Project</button>
        </div>
      </div>
    </div>
  );
}