import { GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { educationData } from '../data/portfolioData';
import './EducationSection.css';

export function EducationSection() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Academic Background"
            title="Education"
            subtitle="Undergraduate engineering studies in Computer Science and Engineering."
          />
        </Reveal>

        <div className="edu-timeline">
          {educationData.map((item) => (
            <Reveal key={item.degree}>
              <article className="surface-card edu-card">
                <span className="edu-card__node" aria-hidden="true" />

                <div className="edu-card__top">
                  <div>
                    <div className="edu-card__degree-row">
                      <span className="edu-card__icon" aria-hidden="true">
                        <GraduationCap size={20} />
                      </span>
                      <h3 className="edu-card__degree">{item.degree}</h3>
                    </div>
                    <p className="edu-card__branch">{item.branch}</p>
                  </div>

                  <div className="edu-card__badges">
                    <span className="edu-card__year-badge">Current Year: {item.currentYear}</span>
                    <span className="edu-card__sgpa-badge">
                      {item.resultLabel}: {item.resultValue}
                    </span>
                  </div>
                </div>

                <div className="edu-card__details">
                  <div>
                    <span className="edu-card__detail-label">Institution</span>
                    <p className="edu-card__detail-value">
                      {item.institution}, {item.location}
                    </p>
                  </div>

                  <div>
                    <span className="edu-card__detail-label">University Affiliation</span>
                    <p className="edu-card__detail-value">{item.university}</p>
                  </div>

                  <div>
                    <span className="edu-card__detail-label">Academic Result</span>
                    <p className="edu-card__detail-value">{item.resultValue}</p>
                  </div>
                </div>

                <div className="edu-card__focus">
                  <span className="edu-card__focus-label">Core Academic Focus</span>
                  <div className="edu-card__focus-chips">
                    {item.courseworkFocus.map((topic) => (
                      <span key={topic} className="edu-card__focus-chip">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
