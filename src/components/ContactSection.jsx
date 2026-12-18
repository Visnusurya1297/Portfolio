import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { portfolioData } from '../data/portfolioData';
import { resetContactSubmission, submitContactMessage } from '../store/portfolioSlice';

export default function ContactSection() {
  const dispatch = useDispatch();
  const { submitted, senderName } = useSelector((state) => state.portfolio.contactSubmission);
  const { profile } = portfolioData;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill in your name, email address, and project message.');
      return;
    }

    dispatch(submitContactMessage({ name: trimmedName }));
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <>
      <section id="contact" className="contact-section">
        <div className="container portfolio-container">
          <div className="centered-section-header">
            <h2 className="section-heading-center">Contacts</h2>
            <div className="coral-vertical-divider" aria-hidden="true">
              <span className="divider-line" />
              <span className="divider-dot" />
            </div>
          </div>

          <div className="">
            {/* Direct Contact Details */}


            {/* Interactive Contact Form */}
            <div className="col-lg-8 col-md-10 col-12 mx-auto">
              <div className="contact-form-panel">
                <div className="contact-info-panel">
                  <h3 className="contact-lead">
                    Have a project or role in mind<span className="coral-dot">?</span>
                  </h3>
                  <p className="contact-copy">
                    Open to React.js Full-Stack Developer opportunities, enterprise dashboard builds,
                    and real-time web applications.
                  </p>

                  <div className="contact-detail-list">
                    <a href={`mailto:${profile.email}`} className="contact-detail-item">
                      <span className="contact-detail-label">Email</span>
                      <span className="contact-detail-value">{profile.email}</span>
                    </a>

                    <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-detail-item">
                      <span className="contact-detail-label">Phone</span>
                      <span className="contact-detail-value">{profile.phone}</span>
                    </a>

                    <div className="contact-detail-item">
                      <span className="contact-detail-label">Location</span>
                      <span className="contact-detail-value">{profile.location}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-coral-solid"
                  >
                    Contact via Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="portfolio-footer">
        <div className="container portfolio-container">
          <div className="footer-inner">
            <p className="footer-copy">
              {profile.brandName} <span className="coral-dot">.</span> {profile.roleTitle}
            </p>
            <p className="footer-location">{profile.location}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
