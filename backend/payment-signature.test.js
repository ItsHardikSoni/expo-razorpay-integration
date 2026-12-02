const { createHmac } = require('node:crypto');
const test = require('node:test');
const assert = require('node:assert/strict');

const { verifyPaymentSignature } = require('./payment-signature');

const secret = 'test-secret';
const orderId = 'order_demo123';
const paymentId = 'pay_demo123';
const signature = createHmac('sha256', secret)
  .update(`${orderId}|${paymentId}`)
  .digest('hex');

test('accepts a valid Razorpay payment signature', () => {
  assert.equal(
    verifyPaymentSignature({ orderId, paymentId, signature, secret }),
    true
  );
});

test('rejects a signature for a different order or payment', () => {
  assert.equal(
    verifyPaymentSignature({ orderId, paymentId: 'pay_other', signature, secret }),
    false
  );
});

test('rejects malformed or missing signatures', () => {
  assert.equal(
    verifyPaymentSignature({ orderId, paymentId, signature: 'not-a-signature', secret }),
    false
  );
  assert.equal(
    verifyPaymentSignature({ orderId, paymentId, signature: undefined, secret }),
    false
  );
  assert.equal(
    verifyPaymentSignature({ orderId: '', paymentId, signature, secret }),
    false
  );
});
