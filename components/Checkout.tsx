import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "./CartContext";

const Checkout: React.FC = () => {
  const router = useRouter();
  const { cart, getTotalPrice } = useCart();
  const subtotal = getTotalPrice();
  const discount = subtotal > 0 ? 300 : 0;
  const total = Math.max(subtotal - discount, 0);

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Checkout</Text>
        <View style={styles.topSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Delivery address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="location-outline" size={18} color="#111" />
            <Text style={styles.cardTitle}>Delivery Address</Text>
          </View>
          <Text style={styles.cardText}>Vipul Gupta</Text>
          <Text style={styles.cardText}>221B Baker Street, Mumbai</Text>
          <Text style={styles.cardText}>Maharashtra — 400001</Text>
          <Text style={styles.cardText}>+91 98765 43210</Text>
          <TouchableOpacity>
            <Text style={styles.changeLink}>Change address →</Text>
          </TouchableOpacity>
        </View>

        {/* Order summary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="receipt-outline" size={18} color="#111" />
            <Text style={styles.cardTitle}>Order Summary</Text>
          </View>

          {cart.length === 0 ? (
            <Text style={styles.cardText}>No items in cart.</Text>
          ) : (
            cart.map((item, i) => (
              <View key={i} style={styles.summaryRow}>
                <Text style={[styles.cardText, { flex: 1, marginRight: 8 }]} numberOfLines={1}>
                  {item.description} × {item.quantity}
                </Text>
                <Text style={styles.cardText}>{item.price}</Text>
              </View>
            ))
          )}

          <View style={styles.separator} />

          <View style={styles.summaryRow}>
            <Text style={styles.cardText}>Subtotal</Text>
            <Text style={styles.cardText}>₹{subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.cardText}>Delivery</Text>
            <Text style={[styles.cardText, { color: "#27ae60" }]}>Free</Text>
          </View>
          {discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.cardText}>Discount</Text>
              <Text style={[styles.cardText, { color: "#27ae60" }]}>
                −₹{discount.toFixed(2)}
              </Text>
            </View>
          )}
          <View style={styles.separator} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Payment method */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="card-outline" size={18} color="#111" />
            <Text style={styles.cardTitle}>Payment Method</Text>
          </View>
          <Text style={styles.cardText}>UPI / Debit Card / Net Banking</Text>
          <TouchableOpacity>
            <Text style={styles.changeLink}>Change payment →</Text>
          </TouchableOpacity>
        </View>

        {/* Place order */}
        <TouchableOpacity style={styles.placeOrderBtn} activeOpacity={0.85}>
          <Text style={styles.placeOrderText}>PLACE ORDER</Text>
          <Ionicons name="checkmark-circle-outline" size={18} color="#fff" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f7f7f7" },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  backBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },

  topTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111",
  },

  topSpacer: { width: 40 },

  scroll: {
    padding: 16,
    paddingBottom: 48,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111",
  },

  cardText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },

  separator: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 12,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },

  totalAmount: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111",
  },

  changeLink: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111",
    marginTop: 10,
    textDecorationLine: "underline",
  },

  placeOrderBtn: {
    backgroundColor: "#111",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
  },

  placeOrderText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1,
  },
});

export default Checkout;
