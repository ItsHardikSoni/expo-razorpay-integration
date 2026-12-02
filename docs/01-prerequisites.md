# 1. Prerequisites

Before starting, install:

- Node.js 20 or newer and npm.
- Android Studio and an Android emulator or device, or Xcode and an iOS simulator or device. iOS builds require macOS.
- Git and a code editor.
- A Razorpay account.

## Generate test keys

1. Sign in to the [Razorpay Dashboard](https://dashboard.razorpay.com/).
2. Switch to **Test Mode**.
3. Open **Account & Settings → API Keys** and generate a test key pair.
4. Keep both values handy. The Key ID is used by the app; the Key Secret is used only by the backend.

Test Mode simulates payments; do not use live keys while following this tutorial. Never commit or share the Key Secret.

## Payment flow

The app asks the backend to create an order. The backend sets the amount and creates the order with Razorpay. The app passes that order ID and the public Key ID to Checkout. After Checkout, the app sends the returned payment details to the backend, which verifies the signature before reporting success.

## Next

Continue to [Expo project setup](./02-expo-project-setup.md).

References: [Razorpay API keys](https://razorpay.com/docs/payments/dashboard/account-settings/api-keys/), [Razorpay React Native prerequisites](https://razorpay.com/docs/payments/payment-gateway/react-native-integration/).