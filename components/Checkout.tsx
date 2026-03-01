import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Checkout = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* 🔹 Header */}
        <Text style={styles.header}>Checkout</Text>

        {/* 🔹 Delivery Address */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <Text style={styles.text}>Vipul Gupta</Text>
          <Text style={styles.text}>221B Baker Street</Text>
          <Text style={styles.text}>Mumbai, Maharashtra</Text>
          <Text style={styles.text}>Phone: +91 98765 43210</Text>

          <TouchableOpacity>
            <Text style={styles.changeBtn}>Change Address</Text>
          </TouchableOpacity>
        </View>

        {/* 🔹 Order Summary */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Order Summary</Text>

          <View style={styles.row}>
            <Text style={styles.text}>Solar Watch × 1</Text>
            <Text style={styles.text}>₹2,999</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.text}>Accessories Kit × 1</Text>
            <Text style={styles.text}>₹799</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.boldText}>Subtotal</Text>
            <Text style={styles.boldText}>₹3,798</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.text}>Delivery</Text>
            <Text style={styles.text}>Free</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.text}>Discount</Text>
            <Text style={[styles.text, { color: "green" }]}>-₹300</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalText}>₹3,498</Text>
          </View>
        </View>

        {/* 🔹 Payment Method */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <Text style={styles.text}>UPI / Card / Net Banking</Text>

          <TouchableOpacity>
            <Text style={styles.changeBtn}>Change Payment Method</Text>
          </TouchableOpacity>
        </View>

        {/* 🔹 Place Order Button */}
        <TouchableOpacity style={styles.orderBtn}>
          <Text style={styles.orderBtnText}>Place Order</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: "#444",
    marginBottom: 4,
  },
  boldText: {
    fontSize: 14,
    fontWeight: "bold",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  changeBtn: {
    color: "#ff3b30",
    marginTop: 8,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 8,
  },
  orderBtn: {
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  orderBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
