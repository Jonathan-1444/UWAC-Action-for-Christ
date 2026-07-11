const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const Stripe = require('stripe');
const { buildCheckoutSessionPayload, sanitizeDonationData } = require('./payment-service');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const donationData = sanitizeDonationData(req.body || {});

    if (!donationData.amount || donationData.amount < 1000) {
      return res.status(400).json({ error: 'Please enter a valid donation amount' });
    }

    if (!['card', 'paypal'].includes(donationData.paymentMethod)) {
      return res.status(400).json({ error: 'Card and PayPal are currently supported for secure checkout' });
    }

    const baseUrl = `${req.protocol}://${req.get('host')}`;

    if (!stripe || !stripeSecretKey) {
      const url = new URL('/donations.html?payment=success', baseUrl).toString();
      return res.json({
        session: {
          id: 'demo-session',
          url,
          mock: true
        }
      });
    }

    const sessionPayload = buildCheckoutSessionPayload(donationData, baseUrl);
    const session = await stripe.checkout.sessions.create({
      ...sessionPayload,
      mode: 'payment',
      payment_method_types: ['card']
    });

    return res.json({ session: { id: session.id, url: session.url } });
  } catch (error) {
    console.error('Checkout session error:', error);
    return res.status(500).json({ error: 'Unable to start secure checkout right now.' });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`WUAC donation server listening on http://localhost:${port}`);
});
