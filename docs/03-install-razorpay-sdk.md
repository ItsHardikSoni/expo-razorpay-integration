# 3. Install the Razorpay SDK

From the Expo project root, install the native SDK and development client:

```sh
npx expo install react-native-razorpay expo-dev-client
```

Expo's installer selects versions compatible with the project's React Native and Expo SDK versions. Native code is compiled into the app, so adding this package requires a new development build.

Do not install an unrelated web checkout package: this tutorial uses Razorpay's native React Native Checkout SDK.

## Next

Continue to [build and run the native app](./04-expo-development-build.md).

References: [Razorpay React Native SDK installation](https://github.com/razorpay/react-native-razorpay#installation), [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/).