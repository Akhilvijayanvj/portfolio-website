import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                        alt="Akhil Vijayan"
                    />
                </div>

                <div className="about-content">
                    <h2>About Me</h2>
                    <p>
                        I’m Akhil Vijayan, an experienced multimedia professional with a strong foundation in both teaching and industry experience.
                        I specialize in delivering engaging online and offline training, creating practical tutorials, and mentoring students in graphic design, 3D modeling, and video editing.
                    </p>
                    <p>
                        Focused on nurturing creativity and helping students gain practical, industry-ready skills through real-world learning.
                    </p>

                    <div className="experience-timeline" style={{ marginTop: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Experience</h3>

                        <div className="job-item" style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Biglearning Edu Tech PVT LTD</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Multimedia Instructor | July 2022 - Oct 2024</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                                Recorded detailed video tutorials on Adobe Photoshop, Blender, and DaVinci Resolve. Provided real-time support to students.
                            </p>
                        </div>

                        <div className="job-item" style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Diginet Online School</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Multimedia Instructor (Part-time) | Feb 2020 - Present</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                                Teaching multimedia courses and guiding students in applied projects.
                            </p>
                        </div>

                        <div className="job-item" style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>Hekur Contractors PVT LTD</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Graphic Designer & 3D Artist | June 2017 - July 2022</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                                Designed 3D models and visualizations for architectural projects using Blender, Maya, and 3ds Max.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
