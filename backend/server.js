const path = require('node:path');
const { randomUUID } = require('node:crypto');
const express = require('express');
const Razorpay = require('razorpay');
const { config } = require('dotenv');
const { verifyPaymentSignature } = require('./payment-signature');

config({ path: path.join(__dirname, '.env') });

const { PORT = '3000', RAZORPAY_KEY_ID: keyId, RAZORPAY_KEY_SECRET: keySecret } = process.env;

if (!keyId || !keySecret) {
  throw new Error('Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in backend/.env.');
}

const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
const app = express();

app.use(express.json({ limit: '10kb' }));

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.post('/api/orders', async (_request, response) => {
  try {
    const order = await razorpay.orders.create({
      amount: 49900,
      currency: 'INR',
      receipt: `demo_${randomUUID().replaceAll('-', '')}`,
    });

    response.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (error) {
    console.error('Unable to create Razorpay order:', error);
    response.status(502).json({ error: 'Unable to create a payment order.' });
  }
});

app.post('/api/payments/verify', (request, response) => {
  const { orderId, paymentId, signature } = request.body ?? {};

  if (
    typeof orderId !== 'string' ||
    typeof paymentId !== 'string' ||
    typeof signature !== 'string' ||
    !orderId.trim() ||
    !paymentId.trim() ||
    orderId.length > 100 ||
    paymentId.length > 100
  ) {
    response.status(400).json({ error: 'Order ID, payment ID, and signature are required.' });
    return;
  }

  const verified = verifyPaymentSignature({
    orderId,
    paymentId,
    signature,
    secret: keySecret,
  });

  if (!verified) {
    response.status(400).json({ error: 'Payment signature verification failed.' });
    return;
  }

  response.json({ verified: true, paymentId });
});

app.listen(Number(PORT), '0.0.0.0', () => {
  console.info(`Razorpay demo API listening on port ${PORT}`);
});
