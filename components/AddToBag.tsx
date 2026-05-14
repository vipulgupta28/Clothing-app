import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Animated,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";

const { width } = Dimensions.get("window");
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const AddToBag: React.FC = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { image, price, description, id } = useLocalSearchParams<{
    image: string;
    price: string;
    description: string;
    id?: string;
  }>();

  const { addToCart, cartCount } = useCart();
  const { isLiked, addToWishlist, removeFromWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showFlyCard, setShowFlyCard] = useState(false);
  const flyAnim = useRef(new Animated.Value(0)).current;

  const isProductLiked = id ? isLiked(id) : false;

  const handleAddToCart = () => {
    if (!selectedSize) {
      Alert.alert("Select a size", "Please pick a size before adding to bag.");
      return;
    }
    addToCart({ image, price, description, size: selectedSize, id: id || description });
    triggerFlyAnimation();
  };

  const handleToggleWishlist = () => {
    if (!id) return;
    if (isProductLiked) {
      removeFromWishlist(id);
    } else {
      addToWishlist({ URL: image, DES: description, PRICE: price, id });
    }
  };

  const triggerFlyAnimation = () => {
    setShowFlyCard(true);
    flyAnim.setValue(0);
    setTimeout(() => {
      Animated.timing(flyAnim, {
        toValue: 1,
        duration: 680,
        useNativeDriver: true,
      }).start(() => setTimeout(() => setShowFlyCard(false), 180));
    }, 80);
  };

  const flyStyle = {
    transform: [
      {
        translateX: flyAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, width - 100],
        }),
      },
      {
        translateY: flyAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -500],
        }),
      },
      {
        scale: flyAnim.interpolate({
          inputRange: [0, 0.75, 1],
          outputRange: [1, 0.45, 0.15],
        }),
      },
    ],
    opacity: flyAnim.interpolate({
      inputRange: [0, 0.6, 1],
      outputRange: [1, 1, 0],
    }),
  };

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false} bounces>
        {/* Hero image — full bleed */}
        <View>
          <Image source={{ uri: image }} style={styles.heroImage} />

          {/* Controls overlaid on image */}
          <View style={[styles.topBar, { top: insets.top + 12 }]}>
            <TouchableOpacity style={styles.circleBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={20} color="#111" />
            </TouchableOpacity>

            <View style={styles.topRight}>
              <TouchableOpacity style={styles.circleBtn} onPress={() => router.push("/cart")}>
                <MaterialIcons name="shopping-cart" size={20} color="#111" />
                {cartCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{cartCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.circleBtn, { marginLeft: 10 }]}
                onPress={handleToggleWishlist}
              >
                <MaterialIcons
                  name={isProductLiked ? "favorite" : "favorite-border"}
                  size={20}
                  color={isProductLiked ? "#e91e63" : "#111"}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Product details */}
        <View style={styles.details}>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.taxNote}>MRP · Inclusive of all taxes</Text>
          <Text style={styles.price}>{price}</Text>

          <View style={styles.divider} />

          <Text style={styles.sizeLabel}>SELECT SIZE</Text>
          <View style={styles.sizeGrid}>
            {SIZES.map((size) => (
              <TouchableOpacity
                key={size}
                style={[styles.sizeBtn, selectedSize === size && styles.sizeBtnActive]}
                onPress={() => setSelectedSize(size)}
                activeOpacity={0.8}
              >
                <Text style={[styles.sizeTxt, selectedSize === size && styles.sizeTxtActive]}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={handleAddToCart}
            activeOpacity={0.85}
          >
            <Text style={styles.addBtnText}>ADD TO BAG</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Fly-to-cart card animation */}
      {showFlyCard && (
        <Animated.View style={[styles.flyCard, flyStyle]}>
          <Image source={{ uri: image }} style={styles.flyImg} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.flyDesc} numberOfLines={1}>
              {description}
            </Text>
            <Text style={styles.flyPrice}>{price}</Text>
            <Text style={styles.flySize}>Size: {selectedSize}</Text>
          </View>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },

  heroImage: {
    width,
    height: width * 1.08,
    resizeMode: "cover",
  },

  topBar: {
    position: "absolute",
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  topRight: { flexDirection: "row" },

  circleBtn: {
    backgroundColor: "#fff",
    borderRadius: 22,
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },

  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#000",
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: { color: "#fff", fontSize: 9, fontWeight: "700" },

  details: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },

  description: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
    lineHeight: 28,
  },

  taxNote: {
    fontSize: 12,
    color: "#bbb",
    marginTop: 12,
    letterSpacing: 0.3,
  },

  price: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111",
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 22,
  },

  sizeLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#bbb",
    letterSpacing: 1.5,
    marginBottom: 14,
  },

  sizeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  sizeBtn: {
    borderWidth: 1.5,
    borderColor: "#e8e8e8",
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 22,
    backgroundColor: "#fff",
  },

  sizeBtnActive: {
    backgroundColor: "#111",
    borderColor: "#111",
  },

  sizeTxt: {
    fontSize: 14,
    color: "#777",
    fontWeight: "500",
  },

  sizeTxtActive: {
    color: "#fff",
    fontWeight: "700",
  },

  addBtn: {
    backgroundColor: "#111",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 28,
  },

  addBtnText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1.5,
  },

  flyCard: {
    position: "absolute",
    bottom: 110,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },

  flyImg: {
    width: 64,
    height: 64,
    borderRadius: 10,
  },

  flyDesc: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111",
  },

  flyPrice: {
    fontSize: 13,
    color: "#666",
    marginTop: 3,
  },

  flySize: {
    fontSize: 12,
    color: "#aaa",
    marginTop: 2,
  },
});

export default AddToBag;
