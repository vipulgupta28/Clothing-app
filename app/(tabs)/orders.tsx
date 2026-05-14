import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function OrdersTab() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>My Orders</Text>
        <View style={styles.empty}>
          <Ionicons name="receipt-outline" size={56} color="#ddd" />
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptySubtext}>
            Your order history will appear here
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, padding: 24 },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111",
    letterSpacing: -0.5,
  },
  empty: { flex: 1, justifyContent: "center", alignItems: "center", gap: 10 },
  emptyTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  emptySubtext: { fontSize: 14, color: "#aaa", textAlign: "center" },
});
