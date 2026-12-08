import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { aboutData, personalInfo } from '../data/portfolioData';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Introduction"
            title="About Me"
            subtitle="Building strong engineering fundamentals in software development, algorithms, and applied artificial intelligence."
          />
        </Reveal>

        <div className="about__grid">
          <Reveal>
            <div className="about__prose">
              {aboutData.paragraphs.map((text) => (
                <p key={text} className="about__paragraph">
                  {text}
                </p>
              ))}

              <ul className="about__highlights" aria-label="Core engineering interests">
                {aboutData.highlights.map((item) => (
                  <li key={item} className="about__highlight-item">
                    <CheckCircle2 size={17} className="about__highlight-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="about__interests">
                <p className="about__interests-label">Areas of Focus</p>
                <div className="about__chips">
                  {personalInfo.interests.map((interest) => (
                    <span key={interest} className="about__chip">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about__actions">
                <a href="#projects" className="btn btn--secondary">
                  View Projects
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <aside className="surface-card about__edu-card" aria-label="Education summary">
              <div className="about__edu-header">
                <span className="about__edu-icon" aria-hidden="true">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <p className="about__edu-eyebrow">Education Summary</p>
                  <h3 className="about__edu-title">{personalInfo.degree}</h3>
                </div>
              </div>

              <div className="about__edu-rows">
                <div className="about__edu-row">
                  <span className="about__edu-label">Specialization</span>
                  <span className="about__edu-value">{personalInfo.branch}</span>
                </div>
                <div className="about__edu-row">
                  <span className="about__edu-label">College</span>
                  <span className="about__edu-value">{personalInfo.college}</span>
                </div>
                <div className="about__edu-row">
                  <span className="about__edu-label">University</span>
                  <span className="about__edu-value">{personalInfo.university}</span>
                </div>
                <div className="about__edu-row">
                  <span className="about__edu-label">Current Academic Year</span>
                  <span className="about__edu-value">{personalInfo.academicYear}</span>
                </div>
              </div>

              <div className="about__edu-footer">
                <span className="about__sgpa-badge">{personalInfo.sgpa}</span>
                <a href="#education" className="btn btn--ghost">
                  Full Details
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
