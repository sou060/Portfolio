import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import projectsData from '../data/projects.json';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'java', label: 'Java' },
  { key: 'react', label: 'React' },
  { key: 'ai', label: 'AI' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [ref, isVisible] = useScrollReveal();

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.categories.includes(activeFilter));

  return (
    <section className="section" id="projects">
      <div className="container" ref={ref}>
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="section-terminal">
            <span className="prompt">$</span> ls projects/
          </div>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Things I've built — from distributed SaaS to AI-powered tools.</p>
        </div>

        <div className={`projects-filters reveal ${isVisible ? 'visible' : ''} reveal-delay-1`}>
          {filters.map(({ key, label }) => (
            <button
              key={key}
              className={`filter-btn ${activeFilter === key ? 'active' : ''}`}
              onClick={() => setActiveFilter(key)}
            >
              {label}
              {key !== 'all' && (
                <span className="filter-count">
                  {projectsData.filter((p) => p.categories.includes(key)).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className={`projects-grid reveal ${isVisible ? 'visible' : ''} reveal-delay-2`}>
          {filteredProjects.map((project) => (
            <div className="project-card project-card-animated" key={project.id}>
              <div className="project-card-header">
                <span className="project-card-icon">📁</span>
                <div className="project-card-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.description}</p>
              
              {project.caseStudySlug && (
                <div style={{ marginBottom: '1rem' }}>
                  <Link to={`/projects/${project.caseStudySlug}`} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                    Read Case Study →
                  </Link>
                </div>
              )}

              <div className="project-card-stack">
                {project.stack.map((tech) => (
                  <span className="stack-tag" key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
