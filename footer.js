class WuacFooter extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const year = new Date().getFullYear();
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                footer {
                    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0f766e 100%);
                    color: white;
                }
                .footer-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 4rem 1rem;
                }
                .footer-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 3rem;
                    margin-bottom: 3rem;
                }
                .footer-section h3 {
                    font-size: 1.125rem;
                    font-weight: bold;
                    margin: 0 0 1.5rem 0;
                    color: white;
                }
                .footer-section h4 {
                    font-size: 1rem;
                    font-weight: 600;
                    margin: 0 0 1.5rem 0;
                    color: #fbbf24;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                .logo-section {
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                    margin-bottom: 1.5rem;
                }
                .logo-icon {
                    width: 2.5rem;
                    height: 2.5rem;
                    border-radius: 0.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
                }
                .logo-icon img {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    border-radius: 0.5rem;
                }
                .logo-text h3 {
                    margin: 0;
                    font-size: 1.125rem;
                }
                .footer-description {
                    color: #bfdbfe;
                    font-size: 0.875rem;
                    line-height: 1.6;
                    margin-bottom: 1.5rem;
                }
                .social-links {
                    display: flex;
                    gap: 0.75rem;
                }
                .social-link {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 2.5rem;
                    height: 2.5rem;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 50%;
                    color: white;
                    transition: all 0.3s ease;
                    text-decoration: none;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .social-link:hover {
                    background: #fbbf24;
                    color: #1e3a8a;
                    transform: translateY(-3px);
                    border-color: #fbbf24;
                }
                .social-icon {
                    font-size: 0.95rem;
                    font-weight: 700;
                    line-height: 1;
                }
                .footer-links {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .footer-links li {
                    margin-bottom: 0.75rem;
                }
                .footer-link {
                    color: #bfdbfe;
                    text-decoration: none;
                    font-size: 0.875rem;
                    transition: all 0.3s ease;
                    position: relative;
                    padding-left: 1.25rem;
                }
                .footer-link::before {
                    content: '→';
                    position: absolute;
                    left: 0;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                .footer-link:hover {
                    color: #fbbf24;
                    padding-left: 1.5rem;
                }
                .footer-link:hover::before {
                    opacity: 1;
                }
                .contact-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                    font-size: 0.875rem;
                    color: #bfdbfe;
                }
                .contact-icon {
                    color: #fbbf24;
                    flex-shrink: 0;
                    margin-top: 0.125rem;
                }
                .footer-bottom {
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    padding-top: 2rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .footer-bottom-content {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    text-align: center;
                    font-size: 0.875rem;
                    color: #bfdbfe;
                }
                .footer-bottom-links {
                    display: flex;
                    gap: 1.5rem;
                    justify-content: center;
                    flex-wrap: wrap;
                }
                .footer-bottom-link {
                    color: #bfdbfe;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                .footer-bottom-link:hover {
                    color: #fbbf24;
                }
                @media (min-width: 768px) {
                    .footer-bottom {
                        flex-direction: row;
                        justify-content: space-between;
                        align-items: center;
                    }
                    .footer-bottom-content {
                        text-align: left;
                    }
                }
            </style>
            
            <footer>
                <div class="footer-container">
                    <div class="footer-grid">
                        <!-- About Section -->
                        <div class="footer-section">
                            <div class="logo-section">
                                <div class="logo-icon"><img src="WUAC logo.png" alt="WUAC Logo"></div>
                                <div class="logo-text">
                                    <h3>WUAC Uganda</h3>
                                </div>
                            </div>
                            <p class="footer-description">
                                Bringing hope, health, and transformation to Mid-Western Uganda through Christ-centered community development since 2008.
                            </p>
                            <div class="social-links">
                                <a href="https://facebook.com" class="social-link" target="_blank" rel="noopener noreferrer">
                                    <i data-feather="facebook" class="w-4 h-4"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Quick Links -->
                        <div class="footer-section">
                            <h4>Quick Links</h4>
                            <ul class="footer-links">
                                <li><a href="index.html" class="footer-link">Home</a></li>
                                <li><a href="about.html" class="footer-link">About Us</a></li>
                                <li><a href="programs.html" class="footer-link">Our Programs</a></li>
                                <li><a href="projects.html" class="footer-link">Projects</a></li>
                                <li><a href="gallery.html" class="footer-link">Gallery</a></li>
                                <li><a href="join.html" class="footer-link">Join Us</a></li>
                                <li><a href="donations.html" class="footer-link">Donate</a></li>
                            </ul>
                        </div>

                        <!-- Contact Section -->
                        <div class="footer-section">
                            <h4>Contact Info</h4>
                            <div class="contact-item">
                                <span class="contact-icon"><i data-feather="map-pin" class="w-4 h-4"></i></span>
                                <span>P.O. Box 123<br>Mbarara, Uganda</span>
                            </div>
                            <div class="contact-item">
                                <span class="contact-icon"><i data-feather="phone" class="w-4 h-4"></i></span>
                                <span>+256 772 123 456</span>
                            </div>
                            <div class="contact-item">
                                <span class="contact-icon"><i data-feather="mail" class="w-4 h-4"></i></span>
                                <span><a href="mailto:atujonah3@gmail.com" style="color: #bfdbfe; text-decoration: none;">atujonah3@gmail.com</a></span>
                            </div>
                        </div>

                        <!-- Resources -->
                        <div class="footer-section">
                            <h4>Resources</h4>
                            <ul class="footer-links">
                                <li><a href="contact.html" class="footer-link">Get in Touch</a></li>
                                <li><a href="join.html" class="footer-link">Join Us</a></li>
                                <li><a href="donations.html" class="footer-link">Support Us</a></li>
                                <li><a href="#" class="footer-link">Privacy Policy</a></li>
                                <li><a href="#" class="footer-link">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>

                    <!-- Footer Bottom -->
                    <div class="footer-bottom">
                        <div class="footer-bottom-content">
                                <p>© ${year} WUAC Action for Christ Uganda Limited. All rights reserved. — Developed by <a href="https://jonathan-1444.github.io/Turnels/" target="_blank" rel="noopener noreferrer" style="color: #fbbf24; text-decoration: underline;">Jonah | Turnels</a></p>
                            </div>
                        <div class="footer-bottom-links">
                            <a href="#" class="footer-bottom-link">Privacy Policy</a>
                            <a href="#" class="footer-bottom-link">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
        
        // Initialize icons after render
        setTimeout(() => {
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }, 0);
    }
}

customElements.define('wuac-footer', WuacFooter);
