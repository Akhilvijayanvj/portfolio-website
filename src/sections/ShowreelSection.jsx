import React from 'react';
import { Play } from 'lucide-react';
import './ShowreelSection.css';

const ShowreelSection = () => {
    return (
        <section className="showreel-section">
            <div className="showreel-container">
                {/* Placeholder image trying to look like a video frame */}
                <img
                    src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop"
                    alt="Showreel Background"
                    className="showreel-placeholder-bg"
                />

                <div className="play-btn-wrapper">
                    <div className="play-btn">
                        <Play size={32} fill="currentColor" />
                    </div>
                    <span className="play-text">Watch Showreel</span>
                </div>
            </div>
        </section>
    );
};

export default ShowreelSection;
