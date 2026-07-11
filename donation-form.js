class WuacDonationForm extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.selectedAmount = 50000;
        this.selectedPaymentMethod = '';
        this.isRecurring = false;
    }

    connectedCallback() {
        this.render();
        this.attachEventListeners();
        this.updateAmountDisplay();
        this.handleSuccessfulRedirect();
    }

    handleSuccessfulRedirect() {
        const params = new URLSearchParams(window.location.search);
        const paymentStatus = params.get('payment');
        const pendingDonation = sessionStorage.getItem('wuac-donation-data');

        if (paymentStatus === 'success' && pendingDonation) {
            try {
                const data = JSON.parse(pendingDonation);
                sessionStorage.removeItem('wuac-donation-data');
                this.showSuccessModal(data);
                window.showToast('Thank you for your donation. Your payment was completed successfully.', 'success');
            } catch (error) {
                console.error('Unable to restore donation success state', error);
            }
        } else if (paymentStatus === 'cancelled') {
            window.showToast('Donation cancelled. You can try again anytime.', 'error');
        }
    }

    async createCheckoutSession(donationData) {
        const response = await fetch('/api/create-checkout-session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(donationData)
        });

        const result = await response.json();

        if (!response.ok || !result.session || !result.session.url) {
            throw new Error(result.error || 'Unable to start secure checkout');
        }

        return result.session;
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    font-family: 'Inter', sans-serif;
                }
                .form-group {
                    margin-bottom: 1.5rem;
                }
                .form-label {
                    display: block;
                    font-size: 0.875rem;
                    font-weight: 600;
                    color: #1e293b;
                    margin-bottom: 0.5rem;
                }
                .form-input {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    border: 1px solid #e2e8f0;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    transition: all 0.2s;
                    background: white;
                }
                .form-input:focus {
                    outline: none;
                    border-color: #3b82f6;
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                }
                .amount-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 0.75rem;
                }
                @media (min-width: 640px) {
                    .amount-grid {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }
                .amount-btn {
                    padding: 0.75rem;
                    border: 2px solid #e2e8f0;
                    border-radius: 0.5rem;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.2s;
                    background: white;
                    font-weight: 500;
                    color: #475569;
                }
                .amount-btn:hover {
                    border-color: #3b82f6;
                    color: #3b82f6;
                }
                .amount-btn.active {
                    background: #059669;
                    border-color: #059669;
                    color: white;
                }
                .payment-methods {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 0.75rem;
                }
                @media (min-width: 640px) {
                    .payment-methods {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }
                .payment-option {
                    position: relative;
                }
                .payment-radio {
                    position: absolute;
                    opacity: 0;
                }
                .payment-label {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 1rem;
                    border: 2px solid #e2e8f0;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    background: white;
                    text-align: center;
                }
                .payment-radio:checked + .payment-label {
                    border-color: #2563eb;
                    background: #eff6ff;
                }
                .check-icon {
                    position: absolute;
                    top: -8px;
                    right: -8px;
                    background: #2563eb;
                    color: white;
                    border-radius: 50%;
                    padding: 4px;
                    opacity: 0;
                    transform: scale(0);
                    transition: all 0.2s;
                }
                .payment-radio:checked + .payment-label .check-icon {
                    opacity: 1;
                    transform: scale(1);
                }
                .submit-btn {
                    width: 100%;
                    padding: 1rem;
                    background: linear-gradient(135deg, #2563eb 0%, #059669 100%);
                    color: white;
                    font-weight: 600;
                    border: none;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                }
                .submit-btn:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px -5px rgba(37, 99, 235, 0.3);
                }
                .submit-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
                .recurring-toggle {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 0.75rem;
                    background: #f8fafc;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .recurring-toggle:hover {
                    background: #f1f5f9;
                }
                .toggle-switch {
                    position: relative;
                    width: 44px;
                    height: 24px;
                    background: #cbd5e1;
                    border-radius: 12px;
                    transition: all 0.2s;
                }
                .toggle-switch.active {
                    background: #059669;
                }
                .toggle-knob {
                    position: absolute;
                    top: 2px;
                    left: 2px;
                    width: 20px;
                    height: 20px;
                    background: white;
                    border-radius: 50%;
                    transition: all 0.2s;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                }
                .toggle-switch.active .toggle-knob {
                    left: 22px;
                }
                .modal {
                    display: none;
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                    z-index: 100;
                    align-items: center;
                    justify-content: center;
                    padding: 1rem;
                }
                .modal.open {
                    display: flex;
                }
                .modal-content {
                    background: white;
                    border-radius: 1rem;
                    max-width: 500px;
                    width: 100%;
                    max-height: 90vh;
                    overflow-y: auto;
                    animation: modalIn 0.3s ease;
                }
                @keyframes modalIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .provider-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.25rem 0.75rem;
                    border-radius: 9999px;
                    font-size: 0.75rem;
                    font-weight: 600;
                }
                .mtn-badge { background: #ffcb05; color: #000; }
                .airtel-badge { background: #ef4444; color: white; }
                .mobile-reminder {
                    font-size: 0.875rem;
                    color: #065f46;
                    background: #ecfdf5;
                    border: 1px solid #bbf7d0;
                    padding: 0.75rem 1rem;
                    border-radius: 0.5rem;
                    margin-top: 0.5rem;
                }
            </style>

            <form id="donation-form">
                <!-- Amount Selection -->
                <div class="form-group">
                    <label class="form-label">Select Amount (UGX)</label>
                    <div class="amount-grid mb-3">
                        <button type="button" class="amount-btn" data-amount="10000">10,000</button>
                        <button type="button" class="amount-btn active" data-amount="50000">50,000</button>
                        <button type="button" class="amount-btn" data-amount="100000">100,000</button>
                        <button type="button" class="amount-btn" data-amount="custom">Other</button>
                    </div>
                    <div id="custom-amount-container" style="display: none;">
                        <input type="number" id="custom-amount" class="form-input" placeholder="Enter custom amount" min="1000">
                    </div>
                    <div class="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                        <p class="text-sm text-blue-800 flex items-center gap-2">
                            <i data-feather="info" class="w-4 h-4"></i>
                            <span id="impact-text">Provides healthcare for a family of 4</span>
                        </p>
                    </div>
                </div>

                <!-- Recurring Option -->
                <div class="form-group">
                    <div class="recurring-toggle" id="recurring-toggle">
                        <div class="toggle-switch" id="toggle-switch">
                            <div class="toggle-knob"></div>
                        </div>
                        <div>
                            <p class="font-semibold text-sm text-slate-700">Make this monthly</p>
                            <p class="text-xs text-slate-500">Support us with a recurring gift</p>
                        </div>
                    </div>
                </div>

                <!-- Payment Methods -->
                <div class="form-group">
                    <label class="form-label">Payment Method</label>
                    <div class="payment-methods">
                        <div class="payment-option">
                            <input type="radio" name="payment" id="pay-card" value="card" class="payment-radio">
                            <label for="pay-card" class="payment-label">
                                <span class="check-icon"><i data-feather="check" class="w-3 h-3"></i></span>
                                <i data-feather="credit-card" class="w-6 h-6 mb-2 text-blue-600"></i>
                                <span class="text-xs font-medium">Card</span>
                            </label>
                        </div>
                        <div class="payment-option">
                            <input type="radio" name="payment" id="pay-paypal" value="paypal" class="payment-radio">
                            <label for="pay-paypal" class="payment-label">
                                <span class="check-icon"><i data-feather="check" class="w-3 h-3"></i></span>
                                <i data-feather="globe" class="w-6 h-6 mb-2 text-blue-800"></i>
                                <span class="text-xs font-medium">PayPal</span>
                            </label>
                        </div>
                        <div class="payment-option">
                            <input type="radio" name="payment" id="pay-mtn" value="mtn" class="payment-radio">
                            <label for="pay-mtn" class="payment-label">
                                <span class="check-icon"><i data-feather="check" class="w-3 h-3"></i></span>
                                <span class="provider-badge mtn-badge mb-1">MTN</span>
                                <span class="text-xs font-medium">Mobile Money</span>
                            </label>
                        </div>
                        <div class="payment-option">
                            <input type="radio" name="payment" id="pay-airtel" value="airtel" class="payment-radio">
                            <label for="pay-airtel" class="payment-label">
                                <span class="check-icon"><i data-feather="check" class="w-3 h-3"></i></span>
                                <span class="provider-badge airtel-badge mb-1">Airtel</span>
                                <span class="text-xs font-medium">Money</span>
                            </label>
                        </div>
                        <div class="payment-option" style="grid-column: span 2;">
                            <input type="radio" name="payment" id="pay-bank" value="bank" class="payment-radio">
                            <label for="pay-bank" class="payment-label">
                                <span class="check-icon"><i data-feather="check" class="w-3 h-3"></i></span>
                                <i data-feather="briefcase" class="w-6 h-6 mb-2 text-slate-600"></i>
                                <span class="text-xs font-medium">Bank Transfer</span>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Personal Details -->
                <div class="form-group">
                    <label class="form-label">Full Name *</label>
                    <input type="text" id="full-name" class="form-input" placeholder="Your full name" required>
                </div>

                <div class="form-group">
                    <label class="form-label">Email Address *</label>
                    <input type="email" id="email" class="form-input" placeholder="your.email@example.com" required>
                </div>

                <div class="form-group" id="phone-group" style="display: none;">
                    <label class="form-label">Phone Number *</label>
                    <div style="position: relative;">
                        <span style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #64748b; font-weight: 500;">+256</span>
                        <input type="tel" id="phone" class="form-input" placeholder="771234567" style="padding-left: 4rem;">
                    </div>
                    <p class="text-xs text-slate-500 mt-1">Required for Mobile Money payments</p>
                    <div id="mobile-reminder" class="mobile-reminder" style="display:none;">You shall be required to enter your mobile money PIN on your phone to confirm the donation. WUAC will never ask you to share your PIN.</div>
                </div>

                <!-- Message -->
                <div class="form-group">
                    <label class="form-label">Message or Prayer (Optional)</label>
                    <textarea id="message" class="form-input" rows="3" placeholder="Leave a message, prayer, or dedication with your donation..."></textarea>
                </div>

                <!-- Card / PayPal / Bank Fields (hidden until needed) -->
                <div id="card-fields" class="form-group" style="display:none;">
                    <label class="form-label">Cardholder Name *</label>
                    <input type="text" id="card-name" class="form-input" placeholder="Name on card">
                    <label class="form-label mt-3">Card Number *</label>
                    <input type="text" id="card-number" class="form-input" placeholder="4242 4242 4242 4242" maxlength="19">
                    <div style="display:flex; gap:0.75rem; margin-top:0.75rem;">
                        <input type="text" id="card-expiry" class="form-input" placeholder="MM/YY" style="flex:1;">
                        <input type="text" id="card-cvv" class="form-input" placeholder="CVV" style="width:100px;">
                    </div>
                    <p class="text-xs text-slate-500 mt-2">For demo purposes we do not store card details. In production use a PCI-compliant provider.</p>
                </div>

                <div id="paypal-fields" class="form-group" style="display:none;">
                    <label class="form-label">PayPal Email *</label>
                    <input type="email" id="paypal-email" class="form-input" placeholder="your-paypal@example.com">
                    <p class="text-xs text-slate-500 mt-2">You will be redirected to PayPal to approve the payment in a live integration.</p>
                </div>

                <div id="bank-fields" class="form-group" style="display:none;">
                    <label class="form-label">Bank Name *</label>
                    <input type="text" id="bank-name" class="form-input" placeholder="Bank name">
                    <label class="form-label mt-3">Account Name *</label>
                    <input type="text" id="account-name" class="form-input" placeholder="Account holder name">
                    <label class="form-label mt-3">Account Number *</label>
                    <input type="text" id="account-number" class="form-input" placeholder="1234567890">
                    <p class="text-xs text-slate-500 mt-2">Use the above details to complete a bank transfer. For demo this will be marked received automatically.</p>
                </div>

                <!-- Security Note -->
                <div class="flex items-start gap-3 mb-6 p-3 bg-green-50 rounded-lg border border-green-100">
                    <i data-feather="shield" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"></i>
                    <p class="text-xs text-green-800">
                        Your donation is safe and secure. We use 256-bit SSL encryption and never store your card details. Registered Non-Profit in Uganda.
                    </p>
                </div> 

                <!-- Submit Button -->
                <button type="submit" class="submit-btn" id="submit-btn">
                    <span id="btn-text">Complete Donation</span>
                    <div id="btn-spinner" class="spinner" style="display: none; border-color: white; border-top-color: transparent; width: 20px; height: 20px;"></div>
                </button>
            </form>

            <!-- Success Modal -->
            <div class="modal" id="success-modal">
                <div class="modal-content">
                    <div style="background: linear-gradient(135deg, #059669 0%, #2563eb 100%); padding: 2rem; text-align: center; color: white;">
                        <div style="width: 64px; height: 64px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;">
                            <i data-feather="check" class="w-8 h-8"></i>
                        </div>
                        <h3 style="font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: bold; margin-bottom: 0.5rem;">Thank You!</h3>
                        <p style="opacity: 0.9;">Your generosity changes lives</p>
                    </div>
                    <div style="padding: 2rem;">
                        <p style="color: #1e293b; line-height: 1.6; margin-bottom: 1.5rem; text-align: center;">
                            Thank you for your generous support. Your gift is restoring hope, dignity, and health to families in Mid-Western Uganda. May God richly bless you.
                        </p>
                        
                        <div style="background: #f8fafc; border-radius: 0.5rem; padding: 1rem; margin-bottom: 1.5rem;">
                            <p style="font-size: 0.875rem; color: #64748b; margin-bottom: 0.5rem;">Donation Reference</p>
                            <p style="font-family: monospace; font-weight: 600; color: #1e293b;" id="ref-number">WUAC-2024-XXXX</p>
                        </div>

                        <p style="font-size: 0.875rem; color: #64748b; text-align: center; margin-bottom: 1.5rem;">
                            A confirmation email has been sent to <span id="confirm-email" style="color: #2563eb; font-weight: 500;"></span>
                        </p>

                        <button onclick="this.closest('.modal').classList.remove('open')" style="width: 100%; padding: 0.75rem; background: #e2e8f0; color: #475569; border: none; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: all 0.2s;">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }, 0);
    }

    attachEventListeners() {
        const form = this.shadowRoot.getElementById('donation-form');
        const amountBtns = this.shadowRoot.querySelectorAll('.amount-btn');
        const customAmountContainer = this.shadowRoot.getElementById('custom-amount-container');
        const customAmountInput = this.shadowRoot.getElementById('custom-amount');
        const paymentRadios = this.shadowRoot.querySelectorAll('input[name="payment"]');
        const phoneGroup = this.shadowRoot.getElementById('phone-group');
        const recurringToggle = this.shadowRoot.getElementById('recurring-toggle');
        const toggleSwitch = this.shadowRoot.getElementById('toggle-switch');

        // Amount selection
        amountBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                amountBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const amount = btn.dataset.amount;
                if (amount === 'custom') {
                    customAmountContainer.style.display = 'block';
                    this.selectedAmount = 0;
                } else {
                    customAmountContainer.style.display = 'none';
                    this.selectedAmount = parseInt(amount);
                }
                this.updateAmountDisplay();
                this.updateImpactText();
            });
        });

        // Custom amount input
        customAmountInput.addEventListener('input', (e) => {
            this.selectedAmount = parseInt(e.target.value) || 0;
            this.updateImpactText();
        });

        // Payment method selection
        paymentRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.selectedPaymentMethod = e.target.value;

                // Show phone input for mobile money
                const cardFields = this.shadowRoot.getElementById('card-fields');
                const paypalFields = this.shadowRoot.getElementById('paypal-fields');
                const bankFields = this.shadowRoot.getElementById('bank-fields');
                const reminder = this.shadowRoot.getElementById('mobile-reminder');

                if (['mtn', 'airtel'].includes(this.selectedPaymentMethod)) {
                    phoneGroup.style.display = 'block';
                    if (reminder) reminder.style.display = 'block';
                    this.shadowRoot.getElementById('phone').required = true;
                } else {
                    phoneGroup.style.display = 'none';
                    if (reminder) reminder.style.display = 'none';
                    this.shadowRoot.getElementById('phone').required = false;
                }

                // Card
                if (cardFields) cardFields.style.display = (this.selectedPaymentMethod === 'card') ? 'block' : 'none';
                // PayPal
                if (paypalFields) paypalFields.style.display = (this.selectedPaymentMethod === 'paypal') ? 'block' : 'none';
                // Bank
                if (bankFields) bankFields.style.display = (this.selectedPaymentMethod === 'bank') ? 'block' : 'none';

                // Set required attributes
                const cardName = this.shadowRoot.getElementById('card-name');
                const cardNumber = this.shadowRoot.getElementById('card-number');
                const cardExpiry = this.shadowRoot.getElementById('card-expiry');
                const cardCvv = this.shadowRoot.getElementById('card-cvv');
                const paypalEmail = this.shadowRoot.getElementById('paypal-email');
                const bankName = this.shadowRoot.getElementById('bank-name');
                const accountName = this.shadowRoot.getElementById('account-name');
                const accountNumber = this.shadowRoot.getElementById('account-number');

                if (cardName) cardName.required = this.selectedPaymentMethod === 'card';
                if (cardNumber) cardNumber.required = this.selectedPaymentMethod === 'card';
                if (cardExpiry) cardExpiry.required = this.selectedPaymentMethod === 'card';
                if (cardCvv) cardCvv.required = this.selectedPaymentMethod === 'card';
                if (paypalEmail) paypalEmail.required = this.selectedPaymentMethod === 'paypal';
                if (bankName) bankName.required = this.selectedPaymentMethod === 'bank';
                if (accountName) accountName.required = this.selectedPaymentMethod === 'bank';
                if (accountNumber) accountNumber.required = this.selectedPaymentMethod === 'bank';
            });
        });

        // Recurring toggle
        recurringToggle.addEventListener('click', () => {
            this.isRecurring = !this.isRecurring;
            toggleSwitch.classList.toggle('active', this.isRecurring);
        });

        // Form submission
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleSubmit();
        });
    }

    updateAmountDisplay() {
        // Could update a live display of the amount
    }

    updateImpactText() {
        const impactText = this.shadowRoot.getElementById('impact-text');
        const amount = this.selectedAmount;
        
        if (amount < 20000) {
            impactText.textContent = 'Provides school supplies for a child';
        } else if (amount < 50000) {
            impactText.textContent = 'Provides a week of nutritious meals';
        } else if (amount < 100000) {
            impactText.textContent = 'Provides healthcare for a family of 4';
        } else if (amount < 200000) {
            impactText.textContent = 'Supports vocational training for youth';
        } else {
            impactText.textContent = 'Funds a community health outreach program';
        }
    }

    async handleSubmit() {
        const submitBtn = this.shadowRoot.getElementById('submit-btn');
        const btnText = this.shadowRoot.getElementById('btn-text');
        const btnSpinner = this.shadowRoot.getElementById('btn-spinner');
        
        // Get form data
        const name = this.shadowRoot.getElementById('full-name').value;
        const email = this.shadowRoot.getElementById('email').value;
        const phone = this.shadowRoot.getElementById('phone').value;
        const message = this.shadowRoot.getElementById('message').value;
        const amount = this.selectedAmount || parseInt(this.shadowRoot.getElementById('custom-amount').value);

        // Validation
        if (!amount || amount < 1000) {
            window.showToast('Please enter a valid donation amount', 'error');
            return;
        }
        if (!this.selectedPaymentMethod) {
            window.showToast('Please select a payment method', 'error');
            return;
        }
        if (['mtn', 'airtel'].includes(this.selectedPaymentMethod) && !phone) {
            window.showToast('Phone number is required for Mobile Money', 'error');
            return;
        }

        // Additional payment-method specific validation
        if (this.selectedPaymentMethod === 'card') {
            const cardNumberEl = this.shadowRoot.getElementById('card-number');
            const cardNameEl = this.shadowRoot.getElementById('card-name');
            const cardExpiryEl = this.shadowRoot.getElementById('card-expiry');
            const cardCvvEl = this.shadowRoot.getElementById('card-cvv');
            const cardNumberVal = cardNumberEl ? cardNumberEl.value.replace(/\s+/g, '') : '';
            if (!cardNameEl || !cardNameEl.value) { window.showToast('Cardholder name is required', 'error'); return; }
            if (!cardNumberVal || !/^\d{12,19}$/.test(cardNumberVal)) { window.showToast('Enter a valid card number', 'error'); return; }
            if (!cardExpiryEl || !/^\d{2}\/\d{2}$/.test(cardExpiryEl.value)) { window.showToast('Enter card expiry as MM/YY', 'error'); return; }
            if (!cardCvvEl || !/^\d{3,4}$/.test(cardCvvEl.value)) { window.showToast('Enter a valid CVV', 'error'); return; }
        }

        if (this.selectedPaymentMethod === 'paypal') {
            const paypalEmailEl = this.shadowRoot.getElementById('paypal-email');
            const paypalEmailVal = paypalEmailEl ? paypalEmailEl.value : '';
            if (!paypalEmailVal) { window.showToast('PayPal email is required', 'error'); return; }
            if (typeof window.validateEmail === 'function' && !window.validateEmail(paypalEmailVal)) { window.showToast('Enter a valid PayPal email', 'error'); return; }
        }

        if (this.selectedPaymentMethod === 'bank') {
            const bankNameEl = this.shadowRoot.getElementById('bank-name');
            const accountNameEl = this.shadowRoot.getElementById('account-name');
            const accountNumberEl = this.shadowRoot.getElementById('account-number');
            if (!bankNameEl || !bankNameEl.value) { window.showToast('Bank name is required', 'error'); return; }
            if (!accountNameEl || !accountNameEl.value) { window.showToast('Account name is required', 'error'); return; }
            if (!accountNumberEl || !/^[0-9A-Za-z\-]{5,30}$/.test(accountNumberEl.value)) { window.showToast('Enter a valid account number', 'error'); return; }
        }

        // Show loading
        submitBtn.disabled = true;
        btnText.textContent = 'Processing...';
        btnSpinner.style.display = 'block';

        // Prepare data
        const donationData = {
            name,
            email,
            phone,
            amount,
            paymentMethod: this.getPaymentMethodName(this.selectedPaymentMethod),
            message,
            isRecurring: this.isRecurring,
            date: new Date().toISOString()
        };

        // Attach masked payment info for confirmation (do NOT store full sensitive data in production)
        if (this.selectedPaymentMethod === 'card') {
            const cardNumberEl = this.shadowRoot.getElementById('card-number');
            const cardNum = cardNumberEl ? cardNumberEl.value.replace(/\s+/g, '') : '';
            const last4 = cardNum.slice(-4);
            donationData.cardMask = last4 ? `**** **** **** ${last4}` : '';
        }
        if (this.selectedPaymentMethod === 'paypal') {
            const paypalEmailEl = this.shadowRoot.getElementById('paypal-email');
            donationData.paypalEmail = paypalEmailEl ? paypalEmailEl.value : '';
        }
        if (this.selectedPaymentMethod === 'bank') {
            const bankNameEl = this.shadowRoot.getElementById('bank-name');
            const accountNumberEl = this.shadowRoot.getElementById('account-number');
            const acct = accountNumberEl ? accountNumberEl.value : '';
            const last4 = acct.slice(-4);
            donationData.bankMask = `${bankNameEl ? bankNameEl.value : ''} •••• ${last4}`;
        }

        try {
            if (['card', 'paypal'].includes(this.selectedPaymentMethod)) {
                window.showToast('Redirecting you to our secure checkout...', 'success');
                const session = await this.createCheckoutSession(donationData);
                sessionStorage.setItem('wuac-donation-data', JSON.stringify(donationData));
                window.location.assign(session.url);
                return;
            }

            if (['mtn', 'airtel'].includes(this.selectedPaymentMethod)) {
                await this.initiateMobileMoney(donationData);
                await window.simulateEmailSending(donationData);
                this.showSuccessModal(donationData);
                window.showToast('Donation received via Mobile Money. Thank you!', 'success');
            } else if (this.selectedPaymentMethod === 'bank') {
                await this.simulateBankProcessing(donationData);
                await window.simulateEmailSending(donationData);
                this.showSuccessModal(donationData);
                window.showToast('Bank transfer noted. We will confirm receipt.', 'success');
            } else {
                await window.simulateEmailSending(donationData);
                this.showSuccessModal(donationData);
            }

            this.shadowRoot.getElementById('donation-form').reset();
            this.selectedAmount = 50000;
            this.selectedPaymentMethod = '';
            this.isRecurring = false;
            this.shadowRoot.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
            this.shadowRoot.querySelector('[data-amount="50000"]').classList.add('active');
            this.shadowRoot.getElementById('custom-amount-container').style.display = 'none';
            this.shadowRoot.getElementById('toggle-switch').classList.remove('active');
            const reminderEl = this.shadowRoot.getElementById('mobile-reminder');
            if (reminderEl) reminderEl.style.display = 'none';

        } catch (error) {
            window.showToast(error.message || 'Something went wrong. Please try again.', 'error');
        } finally {
            submitBtn.disabled = false;
            btnText.textContent = 'Complete Donation';
            btnSpinner.style.display = 'none';
        }
    }

    // Simulated Mobile Money initiation and confirmation
    initiateMobileMoney(donationData) {
        return new Promise((resolve, reject) => {
            // Show user-facing information modal/notice inside shadow DOM
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.left = '0';
            modal.style.top = '0';
            modal.style.right = '0';
            modal.style.bottom = '0';
            modal.style.background = 'rgba(0,0,0,0.5)';
            modal.style.zIndex = '1200';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';

            modal.innerHTML = `
                <div style="background:white; border-radius:12px; max-width:520px; width:90%; padding:20px; text-align:left;">
                    <h3 style="margin:0 0 8px 0; font-size:18px; color:#065f46;">Mobile Money Approval</h3>
                    <p style="margin:0 0 12px 0; color:#374151;">A payment request has been sent to <strong>+256 ${donationData.phone}</strong>. Please follow the prompt on your phone and enter your mobile money PIN to approve the transaction. WUAC will never ask you to share your PIN on this website.</p>
                    <p style="margin:0 0 12px 0; color:#374151;">Waiting for confirmation from your provider...</p>
                    <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:12px;">
                        <button id="mm-cancel" style="padding:8px 12px; border-radius:8px; border:1px solid #e5e7eb; background:#fff;">Cancel</button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const cancelBtn = modal.querySelector('#mm-cancel');
            let cancelled = false;
            cancelBtn.addEventListener('click', () => {
                cancelled = true;
                modal.remove();
                reject(new Error('User cancelled mobile money approval'));
            });

            // Simulate provider processing time (in real implementation, server would call provider API)
            const simulatedProcessingTime = 3500 + Math.floor(Math.random() * 3000);

            setTimeout(() => {
                if (cancelled) return;
                // Randomly simulate success (90%) or failure (10%) for demo
                const success = Math.random() < 0.9;
                modal.remove();
                if (success) {
                    resolve({ success: true, providerRef: `MM-${Date.now()}` });
                } else {
                    reject(new Error('Mobile money provider declined the transaction'));
                }
            }, simulatedProcessingTime);
        });
    }

    // Simulated Card / PayPal processing (client-side demo only - do not use for real payments)
    simulateCardProcessing(donationData) {
        return new Promise((resolve, reject) => {
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.left = '0';
            modal.style.top = '0';
            modal.style.right = '0';
            modal.style.bottom = '0';
            modal.style.background = 'rgba(0,0,0,0.5)';
            modal.style.zIndex = '1200';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';

            modal.innerHTML = `
                <div style="background:white; border-radius:12px; max-width:520px; width:90%; padding:20px; text-align:left;">
                    <h3 style="margin:0 0 8px 0; font-size:18px; color:#1e40af;">Processing Card Payment</h3>
                    <p style="margin:0 0 12px 0; color:#374151;">We are securely processing your card. For security we never collect CVV or card details on our servers in production — use a PCI-compliant provider.</p>
                    <p style="margin:0 0 12px 0; color:#374151;">Please wait while your card is authorized...</p>
                    <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:12px;">
                        <button id="card-cancel" style="padding:8px 12px; border-radius:8px; border:1px solid #e5e7eb; background:#fff;">Cancel</button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const cancelBtn = modal.querySelector('#card-cancel');
            let cancelled = false;
            cancelBtn.addEventListener('click', () => {
                cancelled = true;
                modal.remove();
                reject(new Error('User cancelled card processing'));
            });

            const simulatedProcessing = 2000 + Math.floor(Math.random() * 3000);
            setTimeout(() => {
                if (cancelled) return;
                modal.remove();
                const success = Math.random() < 0.92;
                if (success) resolve({ success: true, providerRef: `CARD-${Date.now()}` });
                else reject(new Error('Card was declined'));
            }, simulatedProcessing);
        });
    }

    simulateBankProcessing(donationData) {
        return new Promise((resolve) => {
            // For demo, we simulate immediate receipt (in production this must be confirmed via bank statement/webhook)
            setTimeout(() => resolve({ success: true, providerRef: `BANK-${Date.now()}` }), 1200);
        });
    }

    getPaymentMethodName(value) {
        const methods = {
            'card': 'Visa/MasterCard',
            'paypal': 'PayPal',
            'mtn': 'MTN Mobile Money',
            'airtel': 'Airtel Money',
            'bank': 'Bank Transfer'
        };
        return methods[value] || value;
    }

    showSuccessModal(data) {
        const modal = this.shadowRoot.getElementById('success-modal');
        const refNumber = this.shadowRoot.getElementById('ref-number');
        const confirmEmail = this.shadowRoot.getElementById('confirm-email');
        
        refNumber.textContent = `WUAC-${Date.now()}`;
        confirmEmail.textContent = data.email;
        
        modal.classList.add('open');
        
        // Re-init icons in modal
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }
}

customElements.define('wuac-donation-form', WuacDonationForm);