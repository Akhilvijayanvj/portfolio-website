import React from 'react';
import './ProcessSection.css';

const steps = [
    {
        number: '01',
        title: 'Idea & Research',
        description: 'I dive deep into your brand, understanding your goals and researching your industry.'
    },
    {
        number: '02',
        title: 'Design & Planning',
        description: 'Sketching, wireframing, and creating the visual direction for your project.'
    },
    {
        number: '03',
        title: 'Production',
        description: 'Bringing designs to life with pixel-perfect execution and high-quality assets.'
    },
    {
        number: '04',
        title: 'Final Delivery',
        description: 'Polishing every detail and delivering files ready for launch.'
    }
];

const ProcessSection = () => {
    return (
        <section className="process-section" id="process">
            <div className="section-header">
                <h2 className="section-title">My Process</h2>
                <p className="section-subtitle">A streamlined workflow from concept to completion.</p>
            </div>

            <div className="process-steps">
                {steps.map((step, index) => (
                    <div className="process-step" key={index}>
                        <span className="step-number">{step.number}</span>
                        <div className="step-content">
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProcessSection;
