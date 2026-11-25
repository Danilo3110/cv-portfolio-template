import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { content } from '../content.js';
import ProjectArt from './ProjectArt.jsx';
import Section from './Section.jsx';

export default function Projects() {
  return (
    <Section id="projects" title="Selected projects" icon={FolderGit2}>
      <ul className="projects-grid">
        {content.projects.map((project) => (
          <li className="project" key={project.title}>
            <ProjectArt type={project.art} />
            <div className="project__body">
              <h3 className="project__title">{project.title}</h3>
              <p className="project__desc">{project.description}</p>
              <ul className="tags">
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {project.links.length > 0 && (
                <ul className="project__links">
                  {project.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
