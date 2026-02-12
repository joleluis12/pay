import {
  View,
  Text,
  StyleSheet,
  Alert,
  Pressable,
  ActivityIndicator,
} from "react-native";

import { useState } from "react";
import { useStripe } from "@stripe/stripe-react-native";

export default function HomeScreen() {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);

  const pagarConGooglePay = async () => {
    try {
      setLoading(true);

      const serverURL = "http://192.168.1.117:4242";

      const response = await fetch(`${serverURL}/payment-intent`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: 9900,
        }),
      });

      if (!response.ok) {
        throw new Error("Servidor no respondió");
      }

      const data = await response.json();

      const { error } = await initPaymentSheet({
        merchantDisplayName: "Refacciones Express",
        paymentIntentClientSecret: data.clientSecret,
        allowsDelayedPaymentMethods: false,
        googlePay: {
          merchantCountryCode: "MX",
          testEnv: true,
          currencyCode: "MXN",
        },
      });

      if (error) {
        Alert.alert("Error inicializando", error.message);
        return;
      }

      const { error: payError } = await presentPaymentSheet();

      if (payError) {
        Alert.alert("Pago cancelado", payError.message);
      } else {
        Alert.alert("Pago exitoso ✅");
      }

    } catch (err: any) {
      Alert.alert("Error", err.message || "No se pudo conectar al servidor");
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Google Pay</Text>
      <Text style={styles.price}>$99 MXN</Text>

      <Pressable
        style={[styles.button, loading && { opacity: 0.6 }]}
        onPress={pagarConGooglePay}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>PAGAR CON GOOGLE PAY</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
  },
  title: {
    fontSize: 22,
    marginBottom: 10,
    color: "#fff",
  },
  price: {
    fontSize: 18,
    marginBottom: 20,
    color: "#aaa",
  },
  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 8,
    width: 250,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
