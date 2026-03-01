import React from "react";
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import productData from "../assets/Data/MenTshirts.json";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useWishlist } from "./WishlistContext";
import { Product, RootStackParamList } from "../types";

type ProductsPageNavigationProp = StackNavigationProp<RootStackParamList>;

const ProductsPage: React.FC = () => {
  const navigation = useNavigation<ProductsPageNavigationProp>();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const isItemInWishlist = (id: string): boolean =>
    wishlist.some((item) => item.id === id);

  const toggleLike = (item: Product) => {
    if (isItemInWishlist(item.id)) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };

  const renderItem = ({ item }: { item: Product }) => {
    if (!item.URL || !item.PRICE || !item.DES) return null;
    const isLiked = isItemInWishlist(item.id);

    return (
      <View style={styles.card}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("AddToBag", {
              image: item.URL,
              price: item.PRICE,
              description: item.DES,
              id: item.id,
            })
          }
        >
          <Image source={{ uri: item.URL }} style={styles.image} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.heartButton}
          onPress={() => toggleLike(item)}
        >
          <MaterialIcons
            name={isLiked ? "favorite" : "favorite-border"}
            size={24}
            color={isLiked ? "#E91E63" : "#000"}
          />
        </TouchableOpacity>

        <View style={styles.details}>
          <Text style={styles.description}>{item.DES}</Text>
          <Text style={styles.price}>{item.PRICE}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <FlatList
        data={productData as Product[]}
        renderItem={renderItem}
        keyExtractor={(item) => item.id?.toString() || `product-${item.DES}`}
        numColumns={2}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },

  container: {
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 40,
  },

  /* 🛍 PRODUCT CARD */
  card: {
    flex: 1,
    margin: 8,
  },

  image: {
    width: "100%",
    height: 260,
    borderRadius: 10,
  },

  /* ❤️ Wishlist Button */
  heartButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 7,
    borderRadius: 50,
    
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
  },

  /* 📄 Product Info */
  details: {
    marginTop: 10,
  },

  description: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111",
    lineHeight: 20,
  },

  price: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: "700",
    color: "#000",
  },
});


export default ProductsPage;
