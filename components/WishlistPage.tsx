import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import { useWishlist } from "./WishlistContext";
import { useCart } from "./CartContext";
import { Ionicons } from "@expo/vector-icons";
import { Product } from "../types";

const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: string | null }>({});

  const handleDelete = (item: Product) => {
    removeFromWishlist(item.id);
  };

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const handleAddToCart = (item: Product) => {
    const selectedSize = selectedSizes[item.id];
    if (selectedSize) {
      addToCart({
        image: item.URL,
        price: item.PRICE,
        description: item.DES,
        size: selectedSize,
        id: item.id,
      });
      Alert.alert("Success", "Item added to cart!");
    } else {
      Alert.alert("HOLA!!", "Please select a size before adding to cart");
    }
  };

  const handleSizeChange = (itemId: string, size: string | null) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [itemId]: size,
    }));
  };

  const renderItem = ({ item }: { item: Product }) => {
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.URL }} style={styles.image} />
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item)}
        >
          <Ionicons name="trash-outline" size={20} color="black" />
        </TouchableOpacity>
        <Text style={styles.name}>{item.DES}</Text>
        <Text style={styles.price}>{item.PRICE}</Text>

        <Text style={styles.sizeText}>Size</Text>
        <View style={styles.dropdownContainer}>
          <Picker
            selectedValue={selectedSizes[item.id] || null}
            onValueChange={(value) => handleSizeChange(item.id, value)}
            style={styles.dropdown}
          >
            <Picker.Item label="Select Size" value={null} />
            {sizes.map((size) => (
              <Picker.Item key={size} label={size} value={size} />
            ))}
          </Picker>
        </View>

        <TouchableOpacity
          style={styles.addToCartButton}
          onPress={() => handleAddToCart(item)}
        >
          <Text style={styles.buttonText}>Add To Cart</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <Text style={styles.title}>My Wishlist</Text>
      {wishlist.length > 0 ? (
        <FlatList
          data={wishlist}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.grid}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your wishlist is empty</Text>
        </View>
      )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    paddingHorizontal: 4,
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  grid: {
    paddingHorizontal: 5,
  },
  card: {
    width: "50%",
    backgroundColor: "#ffffff",
    marginBottom: 16,
    padding: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
  },
  deleteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 5,
    borderRadius: 20,
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
  price: {
    fontSize: 14,
    color: "#333",
    fontWeight: "bold",
    marginTop: 4,
  },
  dropdownContainer: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    marginTop: 8,
    width: "100%",
  },
  dropdown: {
    height: 50,
    justifyContent: "center",
  },
  addToCartButton: {
    backgroundColor: "black",
    marginTop: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
  },
  sizeText: {
    color: "black",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    color: "#666",
  },
});

export default WishlistPage;
