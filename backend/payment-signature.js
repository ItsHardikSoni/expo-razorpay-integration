const { createHmac, timingSafeEqual } = require('node:crypto');

function verifyPaymentSignature({ orderId, paymentId, signature, secret }) {
  if (
    typeof orderId !== 'string' ||
    typeof paymentId !== 'string' ||
    typeof signature !== 'string' ||
    typeof secret !== 'string' ||
    !orderId ||
    !paymentId ||
    !/^[a-f\d]{64}$/i.test(signature)
  ) {
    return false;
  }

  const expected = createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest();
  const supplied = Buffer.from(signature, 'hex');

  return supplied.length === expected.length && timingSafeEqual(expected, supplied);
}

module.exports = { verifyPaymentSignature };
