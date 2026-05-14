import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useWishlist } from "./WishlistContext";
import { useCart } from "./CartContext";
import { Product } from "../types";

const { width } = Dimensions.get("window");
const CARD_W = (width - 48) / 2;
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const handleAddToCart = (item: Product) => {
    const size = selectedSizes[item.id];
    if (!size) {
      Alert.alert("Select a size", "Please pick a size before adding to bag.");
      return;
    }
    addToCart({
      image: item.URL,
      price: item.PRICE,
      description: item.DES,
      size,
      id: item.id,
    });
    Alert.alert("Added!", `${item.DES} (${size}) added to bag.`);
  };

  const renderItem = ({ item }: { item: Product }) => {
    const selectedSize = selectedSizes[item.id];

    return (
      <View style={styles.card}>
        {/* Product image */}
        <View style={styles.imageWrapper}>
          <Image source={{ uri: item.URL }} style={styles.image} />
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => removeFromWishlist(item.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="close" size={14} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Info */}
        <Text style={styles.name} numberOfLines={2}>
          {item.DES}
        </Text>
        <Text style={styles.price}>{item.PRICE}</Text>

        {/* Size picker */}
        <View style={styles.sizeRow}>
          {SIZES.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.sizeBtn, selectedSize === s && styles.sizeBtnActive]}
              onPress={() => setSelectedSizes((prev) => ({ ...prev, [item.id]: s }))}
              activeOpacity={0.75}
            >
              <Text style={[styles.sizeTxt, selectedSize === s && styles.sizeTxtActive]}>
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Add to cart */}
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => handleAddToCart(item)}
          activeOpacity={0.85}
        >
          <Text style={styles.addBtnText}>Add to Bag</Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (wishlist.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.header}>
          <Text style={styles.heading}>Saved Items</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={64} color="#ddd" />
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.emptySubtext}>Tap the heart icon on any product to save it here</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.heading}>Saved Items</Text>
        <Text style={styles.itemCount}>{wishlist.length}</Text>
      </View>

      <FlatList
        data={wishlist}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
    fontWeight: "600",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: "hidden",
  },

  grid: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 110,
  },

  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 16,
  },

  card: {
    width: CARD_W,
    backgroundColor: "#fff",
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  imageWrapper: {
    position: "relative",
  },

  image: {
    width: "100%",
    height: CARD_W * 1.2,
    resizeMode: "cover",
  },

  removeBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111",
    lineHeight: 17,
    marginTop: 10,
    paddingHorizontal: 10,
  },

  price: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111",
    marginTop: 4,
    paddingHorizontal: 10,
  },

  sizeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    paddingHorizontal: 10,
    marginTop: 10,
  },

  sizeBtn: {
    borderWidth: 1,
    borderColor: "#e8e8e8",
    borderRadius: 5,
    paddingVertical: 4,
    paddingHorizontal: 7,
  },

  sizeBtnActive: {
    backgroundColor: "#111",
    borderColor: "#111",
  },

  sizeTxt: {
    fontSize: 10,
    color: "#888",
    fontWeight: "500",
  },

  sizeTxtActive: {
    color: "#fff",
    fontWeight: "700",
  },

  addBtn: {
    backgroundColor: "#111",
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 10,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  addBtnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    paddingBottom: 110,
    gap: 10,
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
    lineHeight: 20,
  },
});

export default WishlistPage;
