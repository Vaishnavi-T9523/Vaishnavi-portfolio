import { ArrowUpRight, Github } from 'lucide-react';
import './ProjectCard.css';

export function ProjectCard({ project, onViewProject }) {
  const previewFeatures = project.features.slice(0, 4);

  return (
    <article className="surface-card project-card">
      <div className="project-card__media">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="project-card__img"
          loading="lazy"
        />
        <span className={`project-card__badge project-card__badge--${project.statusTone}`}>
          <span className="project-card__dot" aria-hidden="true" />
          {project.status}
        </span>
      </div>

      <div className="project-card__body">
        <div>
          <h3 className="project-card__title">{project.title}</h3>
        </div>

        <p className="project-card__summary">{project.summary}</p>

        <ul className="project-card__features" aria-label={`${project.shortTitle} highlights`}>
          {previewFeatures.map((feature) => (
            <li key={feature} className="project-card__feature">
              {feature}
            </li>
          ))}
        </ul>

        <div className="project-card__tags" aria-label="Technologies used">
          {project.technologies.slice(0, 6).map((tech) => (
            <span key={tech} className="project-card__tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="project-card__tag">
              +{project.technologies.length - 6} more
            </span>
          )}
        </div>

        <div className="project-card__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onViewProject(project)}
          >
            View Project
            <ArrowUpRight size={15} />
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <Github size={15} />
              View on GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
