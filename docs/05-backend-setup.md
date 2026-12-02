# 5. Set up the Node.js backend

The backend holds the Razorpay Key Secret and provides two endpoints:

- `POST /api/orders` creates an order for the fixed ₹499 demo product.
- `POST /api/payments/verify` verifies the payment signature after Checkout.

From the repository root, open a terminal and set up the backend:

```sh
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and replace the example values with your Razorpay **Test Mode** Key ID and Key Secret. This file is ignored by Git; do not commit it.

Start the API:

```sh
npm run dev
```

The health endpoint should respond at `http://localhost:3000/health` on your computer. The app running on a phone or emulator must be able to reach the API over HTTPS. For local development, expose port `3000` through a trusted HTTPS tunnel and use its HTTPS URL in the app configuration. A device's `localhost` refers to the device itself, not your development computer.

Keep the tunnel private to your development session. Never use live credentials with a temporary tunnel.

## Next

Continue to [create a Razorpay order](./06-create-razorpay-order.md).