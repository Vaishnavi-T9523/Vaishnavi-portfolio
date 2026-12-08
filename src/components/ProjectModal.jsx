import { useEffect } from 'react';
import { Github, X } from 'lucide-react';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { details } = project;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div className="modal-header__meta">
            <span
              className={`modal-header__status ${
                project.statusTone === 'amber' ? 'modal-header__status--amber' : ''
              }`}
            >
              {project.status}
            </span>
            <h3 id="project-modal-title" className="modal-header__title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-preview">
            <img src={project.image} alt={project.imageAlt} />
          </div>

          {details?.problem && (
            <section className="modal-section">
              <h4>Problem Being Addressed</h4>
              <p>{details.problem}</p>
            </section>
          )}

          {details?.solution && (
            <section className="modal-section">
              <h4>Proposed Technical Solution</h4>
              <p>{details.solution}</p>
            </section>
          )}

          {details?.inputProcessing && (
            <section className="modal-section">
              <h4>How the Software Processes Its Inputs</h4>
              <ul className="modal-list">
                {details.inputProcessing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {details?.overview && (
            <section className="modal-section">
              <h4>Project Overview</h4>
              <p>{details.overview}</p>
            </section>
          )}

          {details?.architecture && (
            <section className="modal-section">
              <h4>Implementation Architecture</h4>
              <p>{details.architecture}</p>
            </section>
          )}

          <section className="modal-section">
            <h4>{details?.implementedFeatures ? 'Implemented Features' : 'Key Features & Scope'}</h4>
            <ul className="modal-list">
              {(details?.implementedFeatures || project.features).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {details?.outputs && (
            <section className="modal-section">
              <h4>Output &amp; Results</h4>
              <p>{details.outputs}</p>
            </section>
          )}

          {details?.roadmap && (
            <section className="modal-section">
              <h4>Development Status &amp; Future Roadmap</h4>
              <p>{details.roadmap}</p>
            </section>
          )}

          <section className="modal-section">
            <h4>Technologies Used</h4>
            <div className="modal-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="modal-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="modal-footer">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <Github size={15} />
              View on GitHub
            </a>
          )}
          <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
