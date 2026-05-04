class WuacNavbar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.isMenuOpen = false;
    }

    connectedCallback() {
        this.render();
        this.attachEventListeners();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                nav {
                    background: linear-gradient(135deg, rgba(30, 58, 138, 0.98) 0%, rgba(16, 185, 129, 0.98) 100%);
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                    backdrop-filter: blur(10px);
                }
                .nav-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }
                .nav-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    height: 5rem;
                }
                .logo {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    text-decoration: none;
                }
                .logo-icon {
                    width: 2.5rem;
                    height: 2.5rem;
                    border-radius: 0.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
                }
                .logo-icon img {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    border-radius: 0.5rem;
                }
                .logo-text {
                    display: none;
                }
                .logo-text h1 {
                    font-size: 1.125rem;
                    font-weight: bold;
                    color: white;
                    margin: 0;
                    line-height: 1.2;
                }
                .logo-text p {
                    font-size: 0.6rem;
                    color: rgba(255, 255, 255, 0.8);
                    margin: 0;
                }
                @media (min-width: 640px) {
                    .logo-text {
                        display: block;
                    }
                }
                .desktop-menu {
                    display: none;
                    align-items: center;
                    gap: 2rem;
                }
                @media (min-width: 1024px) {
                    .desktop-menu {
                        display: flex;
                    }
                }
                .nav-link {
                    color: white;
                    text-decoration: none;
                    font-size: 0.875rem;
                    font-weight: 500;
                    position: relative;
                    padding: 0.5rem 0;
                    transition: color 0.3s ease;
                }
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: #fbbf24;
                    transition: width 0.3s ease;
                }
                .nav-link:hover {
                    color: #fbbf24;
                }
                .nav-link:hover::after {
                    width: 100%;
                }
                .donate-btn {
                    background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
                    color: #1e3a8a;
                    padding: 0.625rem 1.5rem;
                    border-radius: 9999px;
                    font-weight: 600;
                    font-size: 0.875rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s ease;
                    text-decoration: none;
                    box-shadow: 0 4px 15px rgba(245, 158, 11, 0.3);
                }
                .donate-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
                }
                .mobile-menu-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    background: rgba(255, 255, 255, 0.1);
                    border: none;
                    color: white;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .mobile-menu-btn:hover {
                    background: rgba(255, 255, 255, 0.2);
                }
                @media (min-width: 1024px) {
                    .mobile-menu-btn {
                        display: none;
                    }
                }
                .mobile-menu {
                    display: none;
                    background: linear-gradient(135deg, #1e3a8a 0%, #0f766e 100%);
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s ease;
                }
                .mobile-menu.open {
                    display: block;
                    max-height: 500px;
                }
                .mobile-menu-content {
                    padding: 1rem;
                }
                .mobile-menu-content a {
                    display: block;
                    padding: 0.75rem 1rem;
                    border-radius: 0.5rem;
                    color: white;
                    text-decoration: none;
                    font-size: 0.875rem;
                    font-weight: 500;
                    transition: all 0.2s ease;
                }
                .mobile-menu-content a:hover {
                    background: rgba(255, 255, 255, 0.1);
                    color: #fbbf24;
                }
                .mobile-donate-btn {
                    display: block;
                    padding: 0.75rem 1rem;
                    background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
                    color: #1e3a8a;
                    text-align: center;
                    border-radius: 0.5rem;
                    font-weight: 600;
                    margin-top: 0.75rem;
                }
            </style>
            
            <nav>
                <div class="nav-container">
                    <div class="nav-content">
                        <!-- Logo -->
                        <a href="index.html" class="logo">
                            <div class="logo-icon"><img src="WUAC logo.png" alt="WUAC Logo"></div>
                            <div class="logo-text">
                                <h1>WUAC Uganda</h1>
                                <p>Action for Christ</p>
                            </div>
                        </a>

                        <!-- Desktop Menu -->
                        <div class="desktop-menu">
                            <a href="index.html" class="nav-link">Home</a>
                            <a href="about.html" class="nav-link">About</a>
                            <a href="programs.html" class="nav-link">Programs</a>
                            <a href="projects.html" class="nav-link">Projects</a>
                            <a href="gallery.html" class="nav-link">Gallery</a>
                            <a href="contact.html" class="nav-link">Contact</a>
                            <a href="join.html" class="nav-link">Join Us</a>
                            <a href="donations.html" class="donate-btn">
                                <i data-feather="heart" class="w-4 h-4"></i>
                                Donate
                            </a>
                        </div>

                        <!-- Mobile Menu Button -->
                        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle menu">
                            <i data-feather="menu" class="w-6 h-6" id="menu-icon"></i>
                        </button>
                    </div>
                </div>

                <!-- Mobile Menu -->
                <div class="mobile-menu" id="mobile-menu">
                    <div class="mobile-menu-content">
                        <a href="index.html">Home</a>
                        <a href="about.html">About</a>
                        <a href="programs.html">Programs</a>
                        <a href="projects.html">Projects</a>
                        <a href="gallery.html">Gallery</a>
                        <a href="contact.html">Contact</a>
                        <a href="join.html">Join Us</a>
                        <a href="donations.html" class="mobile-donate-btn">❤️ Donate</a>
                    </div>
                </div>
            </nav>
        `;
    }

    attachEventListeners() {
        const btn = this.shadowRoot.getElementById('mobile-menu-btn');
        const menu = this.shadowRoot.getElementById('mobile-menu');
        const icon = this.shadowRoot.getElementById('menu-icon');

        if (btn && menu) {
            btn.addEventListener('click', () => {
                this.isMenuOpen = !this.isMenuOpen;
                menu.classList.toggle('open', this.isMenuOpen);
                if (icon) {
                    icon.setAttribute('data-feather', this.isMenuOpen ? 'x' : 'menu');
                    if (typeof feather !== 'undefined') {
                        feather.replace();
                    }
                }
            });
        }

        // Close menu when clicking links
        const links = this.shadowRoot.querySelectorAll('.mobile-menu-content a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                this.isMenuOpen = false;
                menu.classList.remove('open');
                if (icon) {
                    icon.setAttribute('data-feather', 'menu');
                    if (typeof feather !== 'undefined') {
                        feather.replace();
                    }
                }
            });
        });

        // Initialize feather icons
        setTimeout(() => {
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }, 0);
    }
}

customElements.define('wuac-navbar', WuacNavbar);