import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function TechStrip() {
  return (
    <section className="tech-strip-band" aria-label="Core Technologies">
      <div className="container portfolio-container">
        <div className="tech-strip-grid">
          {portfolioData.techStrip.map((tech) => (
            <span key={tech} className="tech-strip-item">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
