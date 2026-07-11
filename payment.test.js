const test = require('node:test');
const assert = require('node:assert/strict');
const { buildCheckoutSessionPayload, sanitizeDonationData } = require('../payment-service');

test('sanitizeDonationData trims and preserves required values', () => {
  const data = sanitizeDonationData({
    name: '  Jane Doe  ',
    email: 'jane@example.com',
    phone: ' 0771234567 ',
    amount: '25000',
    paymentMethod: 'Card',
    message: '  Support the children  ',
    isRecurring: true
  });

  assert.equal(data.name, 'Jane Doe');
  assert.equal(data.email, 'jane@example.com');
  assert.equal(data.phone, '0771234567');
  assert.equal(data.amount, 25000);
  assert.equal(data.paymentMethod, 'card');
  assert.equal(data.message, 'Support the children');
  assert.equal(data.isRecurring, true);
});

test('buildCheckoutSessionPayload creates Stripe-ready values', () => {
  const payload = buildCheckoutSessionPayload({
    name: 'Jane Doe',
    email: 'jane@example.com',
    amount: 25000,
    paymentMethod: 'card',
    message: 'Support the children',
    isRecurring: false
  }, 'http://localhost:3000/donations.html');

  assert.equal(payload.mode, 'payment');
  assert.equal(payload.line_items[0].price_data.unit_amount, 2500000);
  assert.equal(payload.line_items[0].price_data.currency, 'usd');
  assert.match(payload.success_url, /donations\.html/);
  assert.match(payload.cancel_url, /donations\.html/);
});
