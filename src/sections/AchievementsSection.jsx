import { Award, Binary, GitBranch, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { achievementsData } from '../data/portfolioData';
import './AchievementsSection.css';

const ICON_MAP = {
  Award,
  Users,
  Binary,
  GitBranch,
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Milestones & Growth"
            title="Achievements & Learning"
            subtitle="Verified academic performance, campus involvement, and ongoing foundational engineering milestones."
          />
        </Reveal>

        <div className="achievements__grid">
          {achievementsData.map((item, index) => {
            const IconComponent = ICON_MAP[item.iconName] || Award;
            return (
              <Reveal key={item.id} delay={index * 65}>
                <article className="surface-card achievement-card">
                  <div className="achievement-card__header">
                    <span className="achievement-card__icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </span>
                    <span className="achievement-card__category">{item.category}</span>
                  </div>

                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__desc">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
