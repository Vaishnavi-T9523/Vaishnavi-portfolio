import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <p className="footer__name">{personalInfo.name}</p>
            <p className="footer__headline">{personalInfo.headline}</p>
          </div>

          <div className="footer__links" aria-label="Footer social and contact links">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              <Github size={15} />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a href={`mailto:${personalInfo.email}`} className="footer__link">
              <Mail size={15} />
              Email
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {currentYear} {personalInfo.name} All rights reserved.</p>
          <p>{personalInfo.location}</p>
        </div>
      </div>
    </footer>
  );
}
