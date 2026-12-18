import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ServiceIcon } from './Icons';

export default function AboutSection() {
  const { services, profile, stats, skillCategories } = portfolioData;

  return (
    <section id="about" className="about-section">
      <div className="container portfolio-container">
        <div className="row align-items-start gy-5">
          {/* Left Column: Services Vertical Stepper */}
          <div className="col-lg-5 order-2 order-lg-1">
            <div className="services-stepper">
              {services.map((service, index) => (
                <div key={service.id} className="service-step-item">
                  <div className="stepper-track" aria-hidden="true">
                    <span className="stepper-line" />
                    {index < services.length - 1 && <span className="stepper-dot" />}
                  </div>
                  <div className="service-icon-box">
                    <ServiceIcon type={service.iconType} />
                  </div>
                  <div className="service-text">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-subtitle">{service.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: About Me & Stats */}
          <div className="col-lg-7 order-1 order-lg-2 text-center text-lg-start">
            <h2 className="section-heading-left">About me</h2>
            <p className="about-bio-text">{profile.summary}</p>
            <p className="about-bio-text mt-3">{profile.extendedBio}</p>

            <div className="stats-grid">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <div className="stat-number-row justify-content-center justify-content-lg-start">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-suffix">{stat.suffix}</span>
                  </div>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Complete Resume Technical Skills Matrix */}
        <div className="skills-matrix-wrapper">
          <div className="row g-3 g-md-4">
            {skillCategories.map((group) => (
              <div key={group.category} className="col-12 col-md-6 col-xl-3">
                <div className="skill-group-card">
                  <h3 className="skill-group-title">{group.category}</h3>
                  <div className="skill-pills-wrap">
                    {group.items.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
