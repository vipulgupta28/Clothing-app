import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCart } from "./CartContext";

const Cart: React.FC = () => {
  const router = useRouter();
  const { cart, removeFromCart, getTotalPrice } = useCart();
  const total = getTotalPrice();

  if (cart.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.header}>
          <Text style={styles.heading}>My Bag</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="bag-outline" size={68} color="#ddd" />
          <Text style={styles.emptyTitle}>Your bag is empty</Text>
          <Text style={styles.emptySubtext}>Add items to get started</Text>
          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => router.push("/")}
            activeOpacity={0.85}
          >
            <Text style={styles.shopBtnText}>CONTINUE SHOPPING</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>My Bag</Text>
        <Text style={styles.itemCount}>
          {cart.reduce((s, i) => s + i.quantity, 0)}{" "}
          {cart.reduce((s, i) => s + i.quantity, 0) === 1 ? "item" : "items"}
        </Text>
      </View>

      {/* Cart items list */}
      <FlatList
        data={cart}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.cartImage} />
            <View style={styles.itemDetails}>
              <Text style={styles.itemDesc} numberOfLines={2}>
                {item.description}
              </Text>
              <View style={styles.metaRow}>
                <Text style={styles.metaChip}>Size: {item.size || "N/A"}</Text>
                <Text style={styles.metaChip}>Qty: {item.quantity || 1}</Text>
              </View>
              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removeFromCart(index)}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="trash-outline" size={20} color="#ccc" />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Sticky checkout footer */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => router.push("/checkout")}
          activeOpacity={0.85}
        >
          <Text style={styles.checkoutBtnText}>PROCEED TO CHECKOUT</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },

  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    letterSpacing: -0.5,
  },

  itemCount: {
    fontSize: 13,
    color: "#bbb",
    fontWeight: "500",
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },

  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#fafafa",
    borderRadius: 16,
    padding: 12,
  },

  cartImage: {
    width: 88,
    height: 108,
    borderRadius: 10,
    backgroundColor: "#f0f0f0",
  },

  itemDetails: {
    flex: 1,
    marginLeft: 14,
  },

  itemDesc: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111",
    lineHeight: 20,
    marginBottom: 8,
  },

  metaRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },

  metaChip: {
    fontSize: 11,
    color: "#999",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: "hidden",
  },

  itemPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111",
  },

  deleteBtn: {
    padding: 6,
    alignSelf: "flex-start",
  },

  footer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 110,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    backgroundColor: "#fff",
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  totalLabel: {
    fontSize: 15,
    color: "#888",
    fontWeight: "500",
  },

  totalAmount: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111",
  },

  checkoutBtn: {
    backgroundColor: "#111",
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },

  checkoutBtnText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    paddingBottom: 110,
    gap: 8,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
    marginTop: 16,
  },

  emptySubtext: {
    fontSize: 14,
    color: "#bbb",
    textAlign: "center",
  },

  shopBtn: {
    backgroundColor: "#111",
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 24,
  },

  shopBtnText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
  },
});

export default Cart;
