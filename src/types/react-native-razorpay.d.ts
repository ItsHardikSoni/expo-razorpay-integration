declare module 'react-native-razorpay' {
  type CheckoutOptions = {
    key: string;
    amount: number | string;
    currency?: string;
    name?: string;
    description?: string;
    order_id?: string;
    theme?: { color?: string };
  };

  type PaymentSuccess = {
    razorpay_payment_id: string;
    razorpay_order_id?: string;
    razorpay_signature?: string;
  };

  const RazorpayCheckout: {
    open(options: CheckoutOptions): Promise<PaymentSuccess>;
  };

  export default RazorpayCheckout;
}
