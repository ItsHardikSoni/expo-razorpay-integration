# 6. Create a Razorpay order

Razorpay requires an order for each payment. The order endpoint in `backend/server.js` creates it using the server-side Razorpay SDK:

```js
const order = await razorpay.orders.create({
  amount: 49900,
  currency: 'INR',
  receipt: `demo_${randomUUID()}`,
});
```

Razorpay amounts are specified in the smallest currency unit; `49900` is ₹499. The amount is set on the server rather than accepted from the app, so a client cannot change the price by editing its request.

The endpoint returns only the order ID, amount, currency, and Key ID to the app. It never returns the Key Secret.

Check the endpoint while the backend is running:

```sh
curl -X POST http://localhost:3000/api/orders
```

The response should contain an `orderId` beginning with `order_`. If you receive an error, check the backend terminal and verify that the test keys are set correctly.

## Next

Continue to [open Checkout from the app](./07-integrate-checkout.md).

References: [Razorpay Create an Order API](https://razorpay.com/docs/api/orders/create/), [Razorpay React Native integration](https://razorpay.com/docs/payments/payment-gateway/react-native-integration/).