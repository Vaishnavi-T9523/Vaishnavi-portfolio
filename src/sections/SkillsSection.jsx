import { BrainCircuit, Code2, Cpu, Globe, Wrench } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { skillCategories } from '../data/portfolioData';
import './SkillsSection.css';

const ICON_MAP = {
  Code2,
  Globe,
  Wrench,
  Cpu,
  BrainCircuit,
};

export function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Toolkit"
            title="Technical Skills"
            subtitle="Core languages, web technologies, tools, and foundational CS & AI/ML areas I actively work with and continue to deepen."
          />
        </Reveal>

        <div className="skills__grid">
          {skillCategories.map((category, index) => {
            const IconComponent = ICON_MAP[category.iconName] || Code2;
            return (
              <Reveal key={category.id} delay={index * 60}>
                <article className="surface-card skill-card">
                  <div className="skill-card__top">
                    <span className="skill-card__icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </span>
                    <h3 className="skill-card__title">{category.title}</h3>
                  </div>

                  <p className="skill-card__desc">{category.description}</p>

                  <ul className="skill-card__list" aria-label={category.title}>
                    {category.skills.map((skill) => (
                      <li key={skill} className="skill-card__pill">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
