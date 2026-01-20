import React from 'react';
import './ToolsSkillsSection.css';

const tools = [
    { name: 'Photoshop', icon: 'Ps' },
    { name: 'Blender', icon: 'Bl' },
    { name: 'DaVinci Resolve', icon: 'Dv' },
    { name: 'Maya', icon: 'Ma' },
    { name: 'Lumion', icon: 'Lu' },
    { name: '3ds Max', icon: '3ds' },
    { name: 'Premiere Pro', icon: 'Pr' },
    { name: 'Illustrator', icon: 'Ai' },
];

const ToolsSkillsSection = () => {
    return (
        <section className="tools-section">
            <div className="section-header">
                <h2 className="section-title">Technical Skills</h2>
                <p className="section-subtitle">Industry-standard tools I teach and use.</p>
            </div>

            <div className="tools-grid">
                {tools.map((tool, index) => (
                    <div className="tool-item" key={index}>
                        <div className="tool-icon">{tool.icon}</div>
                        <span className="tool-name">{tool.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ToolsSkillsSection;
