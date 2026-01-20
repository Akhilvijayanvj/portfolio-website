import React, { useState } from 'react';
import './PortfolioSection.css';

const categories = ['All', 'Graphic Design', 'Branding', 'Web Design', 'Video'];

const portfolioItems = [
    { id: 1, title: 'Neon Brand Identity', category: 'Branding', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop' },
    { id: 2, title: 'Modern UI Kit', category: 'Web Design', image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1000&auto=format&fit=crop' },
    { id: 3, title: 'Social Media Campaign', category: 'Graphic Design', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000&auto=format&fit=crop' },
    { id: 4, title: 'Tech Startup Reel', category: 'Video', image: 'https://images.unsplash.com/photo-1535016120720-40c6874c3b13?q=80&w=1000&auto=format&fit=crop' },
    { id: 5, title: 'Minimalist Packaging', category: 'Branding', image: 'https://images.unsplash.com/photo-1633090623321-dfdbb16540b7?q=80&w=1000&auto=format&fit=crop' },
    { id: 6, title: 'App Dashboard', category: 'Web Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop' },
];

const PortfolioSection = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredItems = activeCategory === 'All'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === activeCategory);

    return (
        <section className="portfolio-section" id="portfolio">
            <div className="section-header">
                <h2 className="section-title">Selected Works</h2>
                <p className="section-subtitle">Visual storytelling driven by strategy and creativity.</p>
            </div>

            <div className="portfolio-filters">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="portfolio-grid animate-fade-in">
                {filteredItems.map(item => (
                    <div key={item.id} className="portfolio-item">
                        <img src={item.image} alt={item.title} loading="lazy" />
                        <div className="portfolio-overlay">
                            <span className="portfolio-category">{item.category}</span>
                            <h3 className="portfolio-title">{item.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PortfolioSection;
