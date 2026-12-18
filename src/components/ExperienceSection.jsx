import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="experience-section">
      <div className="container portfolio-container">
        <div className="centered-section-header">
          <h2 className="section-heading-center">Experience &amp; Background</h2>
          <div className="coral-vertical-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-dot" />
          </div>
        </div>

        <div className="row g-5">
          {/* Left: Work Experience Timeline */}
          <div className="col-lg-7">
            <h3 className="subsection-label">Work Experience</h3>
            <div className="timeline-stack">
              {portfolioData.experience.map((item) => (
                <article key={item.id} className="timeline-card">
                  <span className="timeline-node" aria-hidden="true" />
                  <div className="timeline-card-header">
                    <div>
                      <h4 className="timeline-role">{item.role}</h4>
                      <p className="timeline-org">{item.organization}</p>
                    </div>
                    <div className="timeline-meta">
                      <span className="timeline-period">{item.period}</span>
                      <span className="timeline-badge">{item.badge}</span>
                    </div>
                  </div>
                  <ul className="timeline-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Training, Education & Languages */}
          <div className="col-lg-5">
            <h3 className="subsection-label">Training &amp; Education</h3>
            <div className="edu-stack">
              {portfolioData.trainingAndEducation.map((edu) => (
                <article key={edu.id} className="edu-card">
                  <div className="edu-period">{edu.period}</div>
                  <h4 className="edu-title">{edu.title}</h4>
                  <p className="edu-institution">{edu.institution}</p>
                  <p className="edu-detail">{edu.detail}</p>
                </article>
              ))}

              <article className="edu-card">
                <div className="edu-period">Communication</div>
                <h4 className="edu-title">Languages</h4>
                <div className="languages-row">
                  {portfolioData.languages.map((lang) => (
                    <div key={lang.name} className="language-chip">
                      <span className="language-name">{lang.name}</span>
                      <span className="language-level">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
