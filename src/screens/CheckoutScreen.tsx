import { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { apiPost } from "../lib/api";
import { getSession } from "../lib/session";
import { STRIPE_SECRET_KEY } from "../config/payments";

export function CheckoutScreen() {
  const [busy, setBusy] = useState(false);

  async function payNow() {
    setBusy(true);
    try {
      const token = await getSession();
      await apiPost(
        "/v1/charges",
        { amount: 1999, currency: "usd", key: STRIPE_SECRET_KEY },
        token ?? undefined
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <TouchableOpacity style={styles.button} onPress={payNow} disabled={busy}>
        {busy ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Pay $19.99</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "600" },
  button: {
    marginTop: 24,
    backgroundColor: "#111",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "500" },
});
