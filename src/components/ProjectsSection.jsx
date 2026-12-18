import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { portfolioData } from '../data/portfolioData';
import { setProjectFilter } from '../store/portfolioSlice';

export default function ProjectsSection() {
  const dispatch = useDispatch();
  const selectedFilter = useSelector((state) => state.portfolio.selectedProjectFilter);

  const visibleProjects =
    selectedFilter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) =>
            project.tags.includes(selectedFilter) ||
            project.technologies.includes(selectedFilter)
        );

  return (
    <section id="projects" className="projects-section">
      <div className="container portfolio-container">
        <div className="centered-section-header">
          <h2 className="section-heading-center">Projects</h2>
          <div className="coral-vertical-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-dot" />
          </div>
        </div>

        {/* Redux Toolkit Powered Tech Filter */}
        <div className="project-filter-bar" role="group" aria-label="Filter projects by stack">
          {portfolioData.projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-pill-btn ${selectedFilter === filter ? 'is-active' : ''}`}
              onClick={() => dispatch(setProjectFilter(filter))}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="row g-4">
          {visibleProjects.map((project, idx) => (
            <div key={project.id} className="col-12 col-lg-6">
              <article className="project-card">
                <div className="project-card-top">
                  <span className="project-index">0{idx + 1}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>

                <ul className="project-highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
