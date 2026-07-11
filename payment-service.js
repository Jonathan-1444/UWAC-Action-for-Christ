function sanitizeDonationData(data = {}) {
  const amount = Number.parseInt(data.amount, 10);

  return {
    name: String(data.name || '').trim(),
    email: String(data.email || '').trim(),
    phone: String(data.phone || '').trim(),
    amount: Number.isFinite(amount) && amount > 0 ? amount : 0,
    paymentMethod: String(data.paymentMethod || '').trim().toLowerCase(),
    message: String(data.message || '').trim(),
    isRecurring: Boolean(data.isRecurring),
    date: new Date().toISOString()
  };
}

function buildCheckoutSessionPayload(donationData, baseUrl) {
  const cleaned = sanitizeDonationData(donationData);
  const amountInCents = Math.max(cleaned.amount, 1000) * 100;
  const recurringLabel = cleaned.isRecurring ? ' (monthly)' : '';
  const description = `WUAC donation${recurringLabel} from ${cleaned.name || 'a supporter'}`;
  const paymentBaseUrl = baseUrl || 'http://localhost:3000';
  const successUrl = new URL('/donations.html?payment=success', paymentBaseUrl).toString();
  const cancelUrl = new URL('/donations.html?payment=cancelled', paymentBaseUrl).toString();

  return {
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: amountInCents,
          product_data: {
            name: `WUAC donation${recurringLabel}`,
            description
          }
        },
        quantity: 1
      }
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: {
      name: cleaned.name,
      email: cleaned.email,
      phone: cleaned.phone,
      amount: String(cleaned.amount),
      paymentMethod: cleaned.paymentMethod,
      isRecurring: String(cleaned.isRecurring),
      message: cleaned.message
    },
    customer_email: cleaned.email || undefined
  };
}

module.exports = {
  sanitizeDonationData,
  buildCheckoutSessionPayload
};
