# Razorpay in React Native Expo

A step-by-step, beginner-friendly guide and working demo for integrating Razorpay Checkout into an Expo app for Android and iOS.

The demo creates each order on a Node.js server, opens Razorpay Checkout in a native development build, and verifies the returned signature on the server. It uses Razorpay **Test Mode** keys and a fixed ₹499 sample product.

## Tutorial

Follow the chapters in order:

1. [Prerequisites and Razorpay test keys](./docs/01-prerequisites.md)
2. [Expo project setup](./docs/02-expo-project-setup.md)
3. [Install the Razorpay SDK](./docs/03-install-razorpay-sdk.md)
4. [Build and run the native app](./docs/04-expo-development-build.md)
5. [Set up the Node.js backend](./docs/05-backend-setup.md)
6. [Create a Razorpay order](./docs/06-create-razorpay-order.md)
7. [Open Checkout from the app](./docs/07-integrate-checkout.md)
8. [Verify the payment on the server](./docs/08-payment-verification.md)
9. [Test the integration](./docs/09-testing-payments.md)
10. [Troubleshooting](./docs/10-troubleshooting.md)

## Run this demo

Requirements: Node.js 20 or newer, npm, Android Studio for Android builds or Xcode and CocoaPods for iOS builds, and a Razorpay account.

1. Install the app dependencies and create a native development build:

   ```sh
   npm install
   npx expo install react-native-razorpay expo-dev-client
   npx expo prebuild
   npx expo run:android
   ```

   For iOS, use `npx expo run:ios` instead. Razorpay is a native module, so Expo Go is not supported.

2. Set up and start the backend, following [chapter 5](./docs/05-backend-setup.md). Copy `backend/.env.example` to `backend/.env` and add your **Test Mode** API keys.

3. Make the backend reachable from your phone or emulator over HTTPS. For local testing, use an HTTPS tunnel to port `3000`, or use a deployed development backend. Do not expose a production server or real credentials through a temporary tunnel.

4. Copy the root `.env.example` to `.env.local`, set `EXPO_PUBLIC_API_URL` to the backend's HTTPS base URL, then start the app:

   ```sh
   cp .env.example .env.local
   npx expo start
   ```

   Rebuild the native app after adding or changing native dependencies or app configuration.

## Security

The mobile app receives only the Razorpay **Key ID**. Keep the **Key Secret** on the backend, create orders on the backend, and verify every payment signature on the backend before treating a payment as successful. The sample is for learning; a production integration also needs persistent order/payment records, authenticated and rate-limited endpoints, webhook handling, and idempotent fulfillment.

## Project layout

- `src/app/index.tsx` — sample product and native Checkout flow
- `backend/` — demo order and signature-verification API
- `docs/` — step-by-step chapters

## Official references

- [Razorpay React Native integration](https://razorpay.com/docs/payments/payment-gateway/react-native-integration/)
- [Razorpay React Native SDK](https://github.com/razorpay/react-native-razorpay)
- [Razorpay Orders API](https://razorpay.com/docs/api/orders/create/)
- [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/)
- [Expo environment variables](https://docs.expo.dev/guides/environment-variables/)

## License

MIT
