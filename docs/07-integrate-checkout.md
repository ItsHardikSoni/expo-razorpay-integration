# 7. Open Checkout from the app

The demo's checkout flow is in `src/app/index.tsx`. Before opening Checkout, it requests a server-created order. It then passes the order ID, amount, currency, and public Key ID to `RazorpayCheckout.open()`.

Set the backend URL in a root-level `.env.local` file:

```dotenv
EXPO_PUBLIC_API_URL=https://your-development-tunnel.example
```

Start or restart Expo after changing the URL. The value is compiled into the app bundle, so it must not contain secrets. `EXPO_PUBLIC_` variables are public.

The core Checkout options look like this:

```ts
const options = {
  key: order.keyId,
  amount: order.amount,
  currency: order.currency,
  name: 'Razorpay Demo',
  description: 'Razorpay integration demo',
  order_id: order.orderId,
  theme: { color: '#2563EB' },
};

const result = await RazorpayCheckout.open(options);
```

Checkout resolves with payment details on success and rejects on failure or cancellation. A resolved promise is not proof that the payment is valid; send the returned payment ID and signature to the backend as described in the next chapter.

## Next

Continue to [verify the payment on the server](./08-payment-verification.md).

References: [Razorpay React Native SDK usage](https://github.com/razorpay/react-native-razorpay#usage), [Expo environment variables](https://docs.expo.dev/guides/environment-variables/).