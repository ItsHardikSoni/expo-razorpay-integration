# 9. Test the integration

1. Confirm that the backend is running and `/health` responds.
2. Confirm `.env.local` contains the reachable HTTPS backend URL, then reload the development build.
3. Launch the app on an Android or iOS development build. Expo Go and the web target do not include the native Razorpay SDK.
4. Tap **Pay ₹499** and complete a test payment using the test payment methods documented by Razorpay.
5. Confirm that the app shows success only after the backend verifies the signature.
6. Try cancelling Checkout. The app should show that the payment was not completed and allow a later retry.
7. Try the verify endpoint with missing or altered fields; it must reject the request:

   ```sh
   curl -i -X POST http://localhost:3000/api/payments/verify \
     -H 'content-type: application/json' \
     -d '{}'
   ```

Use Razorpay Test Mode credentials throughout testing. Test transactions do not collect real money. Before accepting real payments, follow Razorpay's go-live checklist and replace the test keys on the backend with Live Mode keys. Never put the Key Secret in the app.

References: [Razorpay React Native integration](https://razorpay.com/docs/payments/payment-gateway/react-native-integration/), [Razorpay API keys and test mode](https://razorpay.com/docs/payments/dashboard/account-settings/api-keys/).