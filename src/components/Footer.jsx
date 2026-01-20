import React from 'react';
import { Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-top">
                    <div className="footer-brand">
                        <h3>AKHIL VIJAYAN</h3>
                        <p>Nurturing creativity and helping students gain practical, industry-ready skills through real-world learning.</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h4>Socials</h4>
                            <ul>
                                <li><a href="#"><Instagram size={18} /> Instagram</a></li>
                                <li><a href="#"><Twitter size={18} /> Twitter</a></li>
                                <li><a href="#"><Linkedin size={18} /> LinkedIn</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Contact</h4>
                            <ul>
                                <li><a href="mailto:akhilvijayan427@gmail.com"><Mail size={18} /> akhilvijayan427@gmail.com</a></li>
                                <li><a href="tel:+918129975844"><Phone size={18} /> +91 8129975844</a></li>
                                <li><span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><MapPin size={18} /> Pathanamthitta, Kerala</span></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Akhil Vijayan. All rights reserved.</p>
                    <p>Designed with Passion.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
