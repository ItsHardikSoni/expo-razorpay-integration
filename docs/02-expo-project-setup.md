# 2. Expo project setup

This repository already contains the Expo app used in the tutorial. To follow the same steps in a fresh project:

```sh
npx create-expo-app@latest my-razorpay-app
cd my-razorpay-app
```

Use the Expo Router template if you want to follow this repository's file paths. In this project, the checkout screen is `src/app/index.tsx`.

Razorpay's React Native package includes native Android and iOS code. This integration therefore needs a development build; it cannot run in Expo Go. The next chapters install the package and build the native app.

## Next

Continue to [install the Razorpay SDK](./03-install-razorpay-sdk.md).

References: [Create an Expo project](https://docs.expo.dev/get-started/create-a-project/), [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/).