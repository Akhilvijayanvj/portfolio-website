import React from 'react';
import { ArrowRight } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section className="hero-section" id="home">
            <div className="hero-background">
                <div className="gradient-blob blob-1"></div>
                <div className="gradient-blob blob-2"></div>
            </div>

            <div className="hero-content animate-fade-in">
                <h1 className="hero-headline animate-slide-up">
                    Multimedia Professional <br /> & 3D Artist.
                </h1>
                <p className="hero-tagline animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    Experienced instructor and creative artist specializing in Graphic Design, 3D Modeling, and Video Editing.
                </p>

                <div className="hero-cta animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <a href="#portfolio" className="btn btn-primary">
                        View My Work
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                        Get in Touch <ArrowRight size={18} style={{ marginLeft: '8px', display: 'inline-block', verticalAlign: 'middle' }} />
                    </a>
                </div>

                <div className="hero-media animate-slide-up" style={{ animationDelay: '0.4s' }}>
                    {/* Placeholder for Showreel/Hero Video */}
                    <div className="hero-media-placeholder">
                        Showreel / Hero Video Placeholder
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
