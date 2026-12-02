
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const Razorpay = require('razorpay');
const crypto = require('crypto');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  throw new Error('Missing Razorpay API credentials in backend/.env');
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Demo product price: ₹499
const PRODUCT_AMOUNT = 49900;

// Demo-only order storage.
// Use a persistent database in production.
const createdOrders = new Map();

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Razorpay backend is running',
  });
});

// Create Razorpay order
app.post('/api/payments/create-order', async (req, res) => {
  try {
    const order = await razorpay.orders.create({
      amount: PRODUCT_AMOUNT,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    });

    createdOrders.set(order.id, {
      amount: order.amount,
      currency: order.currency,
    });

    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
  console.error('Razorpay order creation error:', {
    message: error.message,
    statusCode: error.statusCode,
    code: error.error?.code,
    description: error.error?.description,
    field: error.error?.field,
  });

  res.status(500).json({
    success: false,
    message:
      error.error?.description ||
      error.message ||
      'Unable to create payment order',
  });
}
});

// Verify Razorpay payment signature
app.post('/api/payments/verify', async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: 'Missing payment verification details',
      });
    }

    const order = createdOrders.get(razorpay_order_id);

    if (!order) {
      return res.status(400).json({
        success: false,
        message: 'Order not found or expired',
      });
    }

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expected = Buffer.from(expectedSignature, 'hex');
    const received = Buffer.from(razorpay_signature, 'hex');

    if (
      received.length !== expected.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Payment signature verification failed',
      });
    }

    // Verify the payment belongs to this order.
    const payment = await razorpay.payments.fetch(
      razorpay_payment_id
    );

    if (
      payment.order_id !== razorpay_order_id ||
      payment.amount !== order.amount ||
      payment.currency !== order.currency
    ) {
      return res.status(400).json({
        success: false,
        message: 'Payment details do not match the order',
      });
    }

    res.json({
      success: true,
      verified: true,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      paymentStatus: payment.status,
      message: 'Payment signature verified successfully',
    });
  } catch (error) {
    console.error('Verification failed:', error);

    res.status(500).json({
      success: false,
      message: 'Payment verification failed',
    });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Razorpay backend running on port ${PORT}`);
});
