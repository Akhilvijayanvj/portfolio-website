import React from 'react';
import './TestimonialsSection.css';

// Using placeholders as CV didn't have specific testimonials
const testimonials = [
    {
        id: 1,
        text: "Akhil is an amazing instructor. His way of teaching complex 3D concepts made it easy for me to grasp Blender quickly.",
        name: "Student Name",
        role: "3D Modeling Student",
        avatar: "https://randomuser.me/api/portraits/men/44.jpg"
    },
    {
        id: 2,
        text: "Great creative eye! The wedding album designs were beautiful and captured the moments perfectly.",
        name: "Client Name",
        role: "Wedding Client",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
        id: 3,
        text: "Highly professional and skilled in DaVinci Resolve. The color grading on our project was top-notch.",
        name: "Production Head",
        role: "Film Studio",
        avatar: "https://randomuser.me/api/portraits/men/68.jpg"
    }
];

const TestimonialsSection = () => {
    return (
        <section className="testimonials-section">
            <div className="section-header">
                <h2 className="section-title">What People Say</h2>
                <p className="section-subtitle">Feedback from students and clients.</p>
            </div>

            <div className="testimonials-track">
                {testimonials.map((item) => (
                    <div className="testimonial-card" key={item.id}>
                        <p className="testimonial-text">"{item.text}"</p>
                        <div className="client-info">
                            <img src={item.avatar} alt={item.name} className="client-avatar" />
                            <div className="client-details">
                                <h4>{item.name}</h4>
                                <p>{item.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TestimonialsSection;
