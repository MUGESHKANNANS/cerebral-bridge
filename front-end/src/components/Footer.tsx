import { Brain } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer-container">
            <div className="footer-bg-text">Cerebral Bridge</div>
            <div className="footer-inner">
                <div className="footer-grid">
                    {/* Left Column */}
                    <div className="footer-brand-col">
                        <div className="footer-logo">
                            <Brain size={32} />
                            <span>Cerebral.</span>
                        </div>
                        <p className="footer-slogan">
                            Your best place for AI-powered learning.
                        </p>
                    </div>

                    {/* Right Column */}
                    <div className="footer-links-col">
                        {/* Newsletter */}
                        <div className="footer-section">
                            <h4 className="footer-title">NEWSLETTERS</h4>
                            <div className="footer-newsletter">
                                <input type="email" placeholder="jane@student.edu" />
                                <button type="button">GET STARTED</button>
                            </div>
                            <p className="footer-terms">
                                By subscribing, you're accepting our <a href="#">Terms of Service</a>!
                            </p>
                        </div>

                        <div className="footer-menus">
                            <div className="footer-section">
                                <h4 className="footer-title">MENU</h4>
                                <ul className="footer-list">
                                    <li><a href="#">Features</a></li>
                                    <li><a href="#">Benefit</a></li>
                                    <li><a href="#">Live Demo Preview</a></li>
                                </ul>
                            </div>

                            <div className="footer-section">
                                <h4 className="footer-title">SOCIALS</h4>
                                <ul className="footer-list">
                                    <li><a href="#">Instagram</a></li>
                                    <li><a href="#">Twitter</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-copyright">
                    © 2026 Cerebral Bridge. All Right Reserved
                </div>
            </div>
        </footer>
    );
}
