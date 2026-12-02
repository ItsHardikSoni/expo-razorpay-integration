# 8. Verify the payment on the server

After Checkout resolves, the SDK returns `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`. The app sends those values as `orderId`, `paymentId`, and `signature` to `POST /api/payments/verify`. The backend computes an HMAC-SHA256 using the Key Secret and compares it with the supplied signature using a constant-time comparison.

The server reports success only after the signature is valid. The Key Secret and signature verification logic must never be moved into the mobile app.

For this fixed-price tutorial, the backend verifies the order ID created in Checkout and returns `{ "verified": true }` only on a valid signature. In a real application, persist orders and payment status in a database, check that the order belongs to the current user and expected amount, and make fulfillment idempotent. Also configure Razorpay webhooks for reliable server-to-server payment status updates; a client can close or lose network after Checkout.

If verification fails or times out after Checkout, do not automatically tell the customer that payment failed or ask them to pay again. Check the order status on the backend or through Razorpay before allowing another attempt.

## Next

Continue to [test the integration](./09-testing-payments.md).

References: [Razorpay Create an Order API and signature warning](https://razorpay.com/docs/api/orders/create/), [Razorpay React Native integration](https://razorpay.com/docs/payments/payment-gateway/react-native-integration/).