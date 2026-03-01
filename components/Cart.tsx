import React from "react";
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useCart } from "./CartContext";
import { RootStackParamList } from "../types";

type CartNavigationProp = StackNavigationProp<RootStackParamList>;

const Cart: React.FC = () => {
  const { cart, removeFromCart, getTotalPrice } = useCart();
  const navigation = useNavigation<CartNavigationProp>();

  const handleDelete = (index: number) => {
    removeFromCart(index);
  };

  const totalPrice = getTotalPrice();

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <Text style={styles.heading}>Your Cart</Text>
      {cart.length > 0 ? (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
              <View style={styles.cartItem}>
                <Image source={{ uri: item.image }} style={styles.cartImage} />
                <View style={styles.details}>
                  <Text style={styles.description}>{item.description}</Text>
                  <Text style={styles.price}>
                    {item.price}
                  </Text>

                  <Text style={styles.size}>Size: {item.size || "N/A"}</Text>
                  <View style={styles.quantityContainer}>
                    <Text style={styles.quantity}>Quantity: {item.quantity || 1}</Text>
                    <TouchableOpacity onPress={() => handleDelete(index)} style={styles.deleteButton}>
                      <Ionicons name="trash-outline" size={24} color="black" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          />
          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total:</Text>
            <Text style={styles.totalPrice}>Rs. {totalPrice.toFixed(2)}</Text>
          </View>
          <TouchableOpacity
          onPress={()=>navigation.navigate("Checkout")} 
          style={styles.checkoutButton}>
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View>
        <Text style={styles.emptyCartText}>Your cart is empty.</Text>
        
        <TouchableOpacity style={styles.continueShoppingButton} onPress={() => navigation.navigate("Home")}>
          <Text style={styles.continueShoppingText}>Continue to Shop</Text>
        </TouchableOpacity>
        </View>
      )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  cartItem: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#ffffff",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  cartImage: {
    width: 120,
    height: 120,
    marginRight: 15,
    borderRadius: 8,
  },
  details: {
    flex: 1,
  },
  description: {
    fontSize: 14,
    marginBottom: 5,
    color: "#333",
  },
  price: {
    fontSize: 14,
    color: "black",
    marginBottom: 5,
    fontWeight: "600",
  },
  size: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  quantityContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quantity: {
    fontSize: 14,
    color: "#666",
  },
  deleteButton: {
    padding: 5,
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  checkoutButton: {
    backgroundColor: "#000000",
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    marginTop: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  checkoutButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  emptyCartText: {
    fontSize: 18,
    color: "gray",
    textAlign: "center",
    marginTop: 50,
  },
   continueShoppingButton: {
    backgroundColor: "black",
    paddingVertical: 15,
    marginHorizontal: 20,
    alignItems: "center",
    marginBottom: 5,
  },
  continueShoppingText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Cart;