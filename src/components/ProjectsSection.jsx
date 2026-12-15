import React from 'react';
import { PROJECTS_DATA } from '../constants/portfolioData';
import { ProjectCard3D } from './ProjectCard3D';

export function ProjectsSection({ onSelectProject }) {
  return (
    <section className="projects-section" id="projects">
      <div className="section-header-retro reveal-3d">
        <h2 className="section-title-serif">Selected Projects</h2>
      </div>

      <div className="projects-grid-polaroid">
        {PROJECTS_DATA.map((project, idx) => (
          <ProjectCard3D
            key={project.id}
            project={project}
            delayClass={`delay-${(idx % 2) + 1}`}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}

