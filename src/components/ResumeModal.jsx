import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { portfolioData } from '../data/portfolioData';
import { closeResumeModal } from '../store/portfolioSlice';

export default function ResumeModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.portfolio.resumeModalOpen);
  const { profile, skillCategories, experience, projects, trainingAndEducation, languages } =
    portfolioData;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        dispatch(closeResumeModal());
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={() => dispatch(closeResumeModal())}
    >
      <div className="resume-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-toolbar no-print">
          <h3 id="resume-modal-title" className="resume-toolbar-title">
            Resume Preview — {profile.brandName}
          </h3>
          <div className="resume-toolbar-actions">
            <button type="button" className="btn-coral-solid btn-sm-custom" onClick={() => window.print()}>
              Print / Save PDF
            </button>
            <button
              type="button"
              className="btn-coral-outline btn-sm-custom"
              onClick={() => dispatch(closeResumeModal())}
            >
              Close
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <header className="resume-sheet-header">
            <h1>{profile.brandName.toUpperCase()}</h1>
            <p className="resume-sheet-role">{profile.roleTitle.toUpperCase()}</p>
            <p className="resume-sheet-contact">
              {profile.location} | {profile.phone} | {profile.email}
            </p>
          </header>

          <section className="resume-sheet-block">
            <h2>PROFESSIONAL SUMMARY</h2>
            <p>
              {profile.summary} {profile.extendedBio}
            </p>
          </section>

          <section className="resume-sheet-block">
            <h2>TECHNICAL SKILLS</h2>
            {skillCategories.map((cat) => (
              <p key={cat.category} className="resume-skill-line">
                <strong>{cat.category}:</strong> {cat.items.join(', ')}
              </p>
            ))}
          </section>

          <section className="resume-sheet-block">
            <h2>PROFESSIONAL EXPERIENCE</h2>
            {experience.map((job) => (
              <div key={job.id} className="resume-entry">
                <p className="resume-entry-title">
                  <strong>{job.role}</strong> | {job.organization} | <em>{job.period}</em>
                </p>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-sheet-block">
            <h2>KEY PROJECTS</h2>
            {projects.map((proj) => (
              <div key={proj.id} className="resume-entry">
                <p className="resume-entry-title">
                  <strong>{proj.title}</strong> — <em>{proj.technologies.join(', ')}</em>
                </p>
                <ul>
                  {proj.highlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-sheet-block">
            <h2>TRAINING &amp; EDUCATION</h2>
            {trainingAndEducation.map((edu) => (
              <p key={edu.id} className="resume-skill-line">
                <strong>{edu.title}</strong> | {edu.institution} ({edu.period}) — {edu.detail}
              </p>
            ))}
          </section>

          <section className="resume-sheet-block">
            <h2>LANGUAGES</h2>
            <p>{languages.map((l) => `${l.name} (${l.level})`).join(', ')}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
