import React from 'react';
import { useDispatch } from 'react-redux';
import { portfolioData } from '../data/portfolioData';
import { openResumeModal, setActiveSection } from '../store/portfolioSlice';
import { CodeBracketLeft, CodeBracketRight, DeveloperAvatar } from './Icons';

export default function HeroSection() {
  const dispatch = useDispatch();
  const { profile } = portfolioData;

  const handleContactScroll = () => {
    dispatch(setActiveSection('contact'));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container portfolio-container">
        <div className="row align-items-center gy-5">
          {/* Left Text Column */}
          <div className="col-lg-6 hero-copy-col text-center text-lg-start">
            <h1 className="hero-greeting">
              {profile.greeting}
              <span className="coral-dot">.</span>
            </h1>

            <div className="hero-intro-row">
              <span className="hero-accent-line d-none d-lg-block" aria-hidden="true" />
              <p className="hero-name">{profile.introName}</p>
            </div>

            <h2 className="hero-role">{profile.roleTitle}</h2>

            <div className="hero-cta-group justify-content-center justify-content-lg-start">
              <button type="button" className="btn-coral-solid" onClick={handleContactScroll}>
                Get in Touch
              </button>
              <button
                type="button"
                className="btn-coral-outline"
                onClick={() => dispatch(openResumeModal())}
              >
                My resume
              </button>
            </div>
          </div>

          {/* Right Portrait & Glowing Coral Ring Column */}
          <div className="col-lg-6 hero-visual-col">
            <div className="hero-ring-stage">
              <CodeBracketLeft />
              <div className="hero-glow-aura" aria-hidden="true" />
              <div className="hero-coral-ring" aria-hidden="true" />
              <div className="hero-portrait-mask">
                  <img
                    src="/Images/1000087195.png"
                    alt={`${profile.brandName} — ${profile.roleTitle}`}
                    className="hero-portrait-img"
                  />
              </div>
              <CodeBracketRight />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
