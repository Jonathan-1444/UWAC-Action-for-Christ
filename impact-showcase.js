class ImpactShowcase extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .impact-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }
                @media (min-width: 640px) {
                    .impact-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                @media (min-width: 1024px) {
                    .impact-grid {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }
                .impact-card {
                    background: white;
                    border-radius: 1rem;
                    padding: 1.5rem;
                    border: 1px solid #e2e8f0;
                    transition: all 0.3s;
                    position: relative;
                    overflow: hidden;
                }
                .impact-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
                    border-color: #3b82f6;
                }
                .impact-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: linear-gradient(90deg, #2563eb, #059669);
                    opacity: 0;
                    transition: opacity 0.3s;
                }
                .impact-card:hover::before {
                    opacity: 1;
                }
                .icon-wrapper {
                    width: 48px;
                    height: 48px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1rem;
                }
                .amount-tag {
                    display: inline-block;
                    padding: 0.25rem 0.75rem;
                    background: #ecfdf5;
                    color: #059669;
                    font-size: 0.875rem;
                    font-weight: 700;
                    border-radius: 9999px;
                    margin-bottom: 0.75rem;
                }
                .impact-title {
                    font-weight: 600;
                    color: #1e293b;
                    margin-bottom: 0.5rem;
                }
                .impact-desc {
                    font-size: 0.875rem;
                    color: #64748b;
                    line-height: 1.5;
                }
            </style>

            <div class="impact-grid">
                <div class="impact-card">
                    <div class="icon-wrapper" style="background: #fef3c7;">
                        <i data-feather="book-open" style="color: #f59e0b; width: 24px; height: 24px;"></i>
                    </div>
                    <span class="amount-tag">UGX 10,000</span>
                    <h3 class="impact-title">School Supplies</h3>
                    <p class="impact-desc">Provides notebooks, pencils, and essential learning materials for a child for one term.</p>
                </div>

                <div class="impact-card">
                    <div class="icon-wrapper" style="background: #d1fae5;">
                        <i data-feather="heart" style="color: #10b981; width: 24px; height: 24px;"></i>
                    </div>