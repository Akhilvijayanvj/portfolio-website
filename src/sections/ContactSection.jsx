import React from 'react';
import './ContactSection.css';

const ContactSection = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="section-header">
                <h2 className="section-title">Let's Work Together</h2>
                <p className="section-subtitle">Have a project in mind? Fill out the form below.</p>
            </div>

            <div className="contact-container animate-fade-in">
                <form className="contact-form">
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" className="form-input" placeholder="Your Name" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" className="form-input" placeholder="Your Email" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="project-type">Project Type</label>
                        <select id="project-type" className="form-select">
                            <option value="">Select a service...</option>
                            <option value="branding">Branding</option>
                            <option value="web-design">Web Design</option>
                            <option value="video">Video Editing</option>
                            <option value="marketing">Marketing Assets</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" className="form-textarea" placeholder="Tell me about your project..."></textarea>
                    </div>

                    <button type="submit" className="submit-btn">Send Message</button>
                </form>
            </div>
        </section>
    );
};

export default ContactSection;
