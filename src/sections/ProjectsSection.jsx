import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { projectsData } from '../data/portfolioData';
import './ProjectsSection.css';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="Practical software, web, AI/ML, and IoT concept projects. Select View Project on any card for full technical architecture and implementation details."
          />
        </Reveal>

        <div className="projects__grid">
          {projectsData.map((project, index) => (
            <Reveal key={project.id} delay={index * 70}>
              <ProjectCard project={project} onViewProject={setSelectedProject} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
