
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import RazorpayCheckout from 'react-native-razorpay';
import { SafeAreaView } from 'react-native-safe-area-context';

const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');

const PRODUCT = {
  name: 'Razorpay Integration Demo',
  description: 'React Native Expo payment demonstration',
  price: 499,
};

type OrderResponse = {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
};

function getErrorMessage(error: unknown) {
  if (
    typeof error === 'object' &&
    error !== null &&
    'description' in error &&
    typeof error.description === 'string'
  ) {
    return error.description;
  }
  return error instanceof Error ? error.message : 'An unexpected error occurred.';
}

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (loading) return;

    if (!API_URL) {
      Alert.alert('Backend URL missing', 'Set EXPO_PUBLIC_API_URL in your root .env.local file.');
      return;
    }

    setLoading(true);

    try {
      let order: OrderResponse;
      try {
        const orderResponse = await fetch(`${API_URL}/api/orders`, { method: 'POST' });
        const orderData = await orderResponse.json();
        if (!orderResponse.ok) {
          throw new Error(orderData.error || 'Unable to create a payment order.');
        }
        if (
          typeof orderData.orderId !== 'string' ||
          typeof orderData.amount !== 'number' ||
          !Number.isInteger(orderData.amount) ||
          orderData.amount <= 0 ||
          typeof orderData.currency !== 'string' ||
          typeof orderData.keyId !== 'string'
        ) {
          throw new Error('The backend returned an invalid order.');
        }
        order = orderData;
      } catch (error) {
        Alert.alert('Unable to start checkout', getErrorMessage(error));
        return;
      }

      let payment: Awaited<ReturnType<typeof RazorpayCheckout.open>>;
      try {
        payment = await RazorpayCheckout.open({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          name: 'Razorpay Demo',
          description: PRODUCT.description,
          order_id: order.orderId,
          theme: { color: '#2563EB' },
        });
      } catch (error) {
        Alert.alert('Payment not completed', getErrorMessage(error));
        return;
      }

      try {
        if (
          !payment.razorpay_payment_id ||
          !payment.razorpay_signature ||
          (payment.razorpay_order_id && payment.razorpay_order_id !== order.orderId)
        ) {
          throw new Error('Checkout returned incomplete or mismatched payment details.');
        }

        const verifyResponse = await fetch(`${API_URL}/api/payments/verify`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: order.orderId,
            paymentId: payment.razorpay_payment_id,
            signature: payment.razorpay_signature,
          }),
        });
        const verification = await verifyResponse.json();
        if (!verifyResponse.ok || verification.verified !== true) {
          throw new Error(verification.error || 'The server could not verify this payment.');
        }

        Alert.alert('Payment verified', `Payment ID: ${verification.paymentId}`);
      } catch (error) {
        Alert.alert(
          'Payment submitted, verification pending',
          `${getErrorMessage(error)} Do not retry yet; check the payment status with your backend or Razorpay Dashboard.`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>R</Text>
          <Text style={styles.brand}>Razorpay Demo</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>PAYMENT GATEWAY DEMO</Text>
          <Text style={styles.title}>Simple. Secure. Payments.</Text>
          <Text style={styles.subtitle}>
            Learn how to integrate Razorpay into your React Native Expo app.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.productIcon}>
            <Text style={styles.productEmoji}>📱</Text>
          </View>

          <Text style={styles.productTitle}>{PRODUCT.name}</Text>
          <Text style={styles.description}>{PRODUCT.description}</Text>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.muted}>Product amount</Text>
            <Text style={styles.price}>₹{PRODUCT.price.toFixed(2)}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.muted}>Taxes</Text>
            <Text style={styles.price}>₹0.00</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Total payable</Text>
            <Text style={styles.total}>₹{PRODUCT.price.toFixed(2)}</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.payButton,
              pressed && styles.pressed,
              loading && styles.disabled,
            ]}
            onPress={handlePayment}
            disabled={loading}
          >
            <Text style={styles.payButtonText}>
              {loading ? 'Processing...' : 'Pay ₹499'}
            </Text>
          </Pressable>

          <View style={styles.secureRow}>
            <Text style={styles.secureIcon}>🔒</Text>
            <Text style={styles.secureText}>
              Secure payment powered by Razorpay
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>What this demo covers</Text>
          {[
            'Razorpay SDK integration',
            'Backend order creation',
            'Payment checkout',
            'Server-side verification',
          ].map((item) => (
            <View key={item} style={styles.infoRow}>
              <Text style={styles.check}>✓</Text>
              <Text style={styles.infoText}>{item}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.footer}>
          Built with React Native Expo & Razorpay
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    padding: 22,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 35,
  },
  logo: {
    backgroundColor: '#2563EB',
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    width: 42,
    height: 42,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 12,
    overflow: 'hidden',
  },
  brand: {
    fontSize: 19,
    fontWeight: '700',
    color: '#172554',
  },
  hero: {
    marginBottom: 25,
  },
  eyebrow: {
    color: '#2563EB',
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#172554',
    lineHeight: 38,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  productIcon: {
    width: 55,
    height: 55,
    backgroundColor: '#EFF6FF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 17,
  },
  productEmoji: {
    fontSize: 27,
  },
  productTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#172554',
  },
  description: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 7,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 20,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 7,
  },
  muted: {
    color: '#64748B',
    fontSize: 14,
  },
  price: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#172554',
  },
  total: {
    fontSize: 21,
    fontWeight: '800',
    color: '#172554',
  },
  payButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.5,
  },
  secureRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 18,
  },
  secureIcon: {
    fontSize: 12,
  },
  secureText: {
    color: '#64748B',
    fontSize: 11,
  },
  infoCard: {
    marginTop: 22,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#172554',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
    gap: 10,
  },
  check: {
    color: '#16A34A',
    fontSize: 17,
    fontWeight: '700',
  },
  infoText: {
    color: '#475569',
    fontSize: 13,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 25,
  },
});
