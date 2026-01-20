import React from 'react';
import {
    Palette,
    Share2,
    MonitorPlay,
    PenTool,
    Box,
    Video,
    Film,
    GraduationCap
} from 'lucide-react';
import './ServicesSection.css';

const services = [
    {
        icon: <GraduationCap size={24} />,
        title: "Multimedia Training",
        description: "Hands-on training in graphic design, 3D modeling, and video editing tools."
    },
    {
        icon: <Box size={24} />,
        title: "3D Modeling",
        description: "Architectural visualizations and 3D assets using Blender, Maya, and 3ds Max."
    },
    {
        icon: <Video size={24} />,
        title: "Video Editing",
        description: "Professional cuts and narrative pacing for wedding films and highlights."
    },
    {
        icon: <Palette size={24} />,
        title: "Graphic Design",
        description: "Promotional materials, social media creatives, and album designs."
    },
    {
        icon: <Film size={24} />,
        title: "Color Grading",
        description: "Cinematic color correction using DaVinci Resolve."
    },
    {
        icon: <MonitorPlay size={24} />,
        title: "Online Tutorials",
        description: "Detailed video tutorials and course creation for online learning platforms."
    },
    {
        icon: <PenTool size={24} />,
        title: "Photo Editing",
        description: "High-end photo retouching and manipulation using Adobe Photoshop."
    },
    {
        icon: <Share2 size={24} />,
        title: "Technical Support",
        description: "Guidance and technical problem-solving for multimedia students."
    }
];

const ServicesSection = () => {
    return (
        <section className="services-section" id="services">
            <div className="section-header">
                <h2 className="section-title">My Expertise</h2>
                <p className="section-subtitle">Teaching and creating with passion.</p>
            </div>

            <div className="services-grid">
                {services.map((service, index) => (
                    <div className="service-card" key={index}>
                        <div className="service-icon">
                            {service.icon}
                        </div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ServicesSection;
