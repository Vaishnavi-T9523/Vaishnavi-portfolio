import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__greeting">
            <span className="hero__greeting-dot" aria-hidden="true" />
            Hello, I&apos;m
          </span>

          <h1 className="hero__name">VAISHNAVI T.</h1>
          <p className="hero__headline">{personalInfo.headline}</p>
          <p className="hero__intro">{personalInfo.intro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              Explore My Projects
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn--secondary">
              Contact Me
            </a>
          </div>

          <div className="hero__social-row">
            <span className="hero__social-label">Profiles:</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="Vaishnavi T. on GitHub"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="Vaishnavi T. on LinkedIn"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hero__social-link"
              aria-label={`Email ${personalInfo.email}`}
            >
              <Mail size={16} />
              Email
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait-card">
            <div className="portrait-card__frame">
              {personalInfo.profileImage ? (
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.profileImageAlt}
                  className="portrait-card__photo"
                />
              ) : (
                <div className="portrait-card__placeholder">
                  <div className="portrait-card__monogram" aria-hidden="true">
                    {personalInfo.initials}
                  </div>
                  <span className="portrait-card__role">B.E. Computer Science</span>
                  <p className="portrait-card__caption">
                    Software Development &bull; AI/ML &bull; Problem Solving
                  </p>
                </div>
              )}
            </div>

            <div className="portrait-card__meta">
              <div className="portrait-card__stat">
                <span className="portrait-card__stat-label">Academic Year</span>
                <span className="portrait-card__stat-value">{personalInfo.academicYear}</span>
              </div>
              <div className="portrait-card__stat">
                <span className="portrait-card__stat-label">Academic Result</span>
                <span className="portrait-card__stat-value">{personalInfo.sgpa}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
