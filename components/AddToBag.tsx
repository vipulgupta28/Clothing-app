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
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { MaterialIcons } from "@expo/vector-icons";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { RootStackParamList } from "../types";

type AddToBagNavigationProp = StackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get("window");

type AddToBagRouteProp = RouteProp<RootStackParamList, "AddToBag">;

const AddToBag: React.FC = () => {
  const route = useRoute<AddToBagRouteProp>();
  const { image, price, description, id } = route.params;
  const navigation = useNavigation<AddToBagNavigationProp>();
  const { addToCart, cartCount } = useCart();
  const { isLiked, addToWishlist, removeFromWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showAnimatedBox, setShowAnimatedBox] = useState(false);
  const animationValue = useRef(new Animated.Value(0)).current;
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const isProductLiked = id ? isLiked(id) : false;

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart({
        image,
        price,
        description,
        size: selectedSize,
        id: id || description,
      });
      animateCartAddition();
    } else {
      Alert.alert("HOLA!!", "Please select a size before adding to cart");
    }
  };

  const handleToggleWishlist = () => {
    if (id) {
      if (isProductLiked) {
        removeFromWishlist(id);
      } else {
        addToWishlist({
          URL: image,
          DES: description,
          PRICE: price,
          id: id,
        });
      }
    }
  };

  const animateCartAddition = () => {
    setShowAnimatedBox(true);
    animationValue.setValue(0);

    setTimeout(() => {
      Animated.timing(animationValue, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }).start(() => {
        setTimeout(() => {
          setShowAnimatedBox(false);
        }, 300);
      });
    }, 100);
  };

  const animatedStyle = {
    transform: [
      {
        translateX: animationValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, width - 100],
        }),
      },
      {
        translateY: animationValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -550],
        }),
      },
      {
        scale: animationValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.2],
        }),
      },
    ],
    opacity: animationValue.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 1, 0],
    }),
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
        <View style={styles.iconContainer}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate("Cart")}
          >
            <MaterialIcons name="shopping-cart" size={24} color="#333" />
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} onPress={handleToggleWishlist}>
            <MaterialIcons
              name={isProductLiked ? "favorite" : "favorite-border"}
              size={30}
              color={isProductLiked ? "#E91E63" : "#333"}
            />
          </TouchableOpacity>
        </View>

        <Image source={{ uri: image }} style={styles.image} />

        <View style={styles.details}>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.priceTitle}>MRP Inclusive of all taxes</Text>
          <Text style={styles.price}>{price}</Text>
          <Text style={styles.size}>Size</Text>
        </View>

        <View style={styles.buttonContainer}>
          {sizes.map((size) => (
            <TouchableOpacity
              key={size}
              style={[styles.button, selectedSize === size && styles.selectedButton]}
              onPress={() => setSelectedSize(size)}
            >
              <Text
                style={[
                  styles.buttonText,
                  selectedSize === size && styles.selectedButtonText,
                ]}
              >
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>

        {showAnimatedBox && (
          <Animated.View style={[styles.animatedBox, animatedStyle]}>
            <View style={styles.animatedContent}>
              <Image source={{ uri: image }} style={styles.boxImage} />

              <View style={styles.animatedTextContainer}>
                <Text style={styles.animatedDescription}>{description}</Text>
                <Text style={styles.animatedPrice}>{price}</Text>
                <Text style={styles.animatedSize}>Size: {selectedSize}</Text>
              </View>
            </View>
          </Animated.View>
        )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContainer: {
    paddingBottom: 24,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  image: {
    width: width,
    height: 600,
    resizeMode: "cover",
  },
  details: {
    padding: 20,
  },
  description: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  priceTitle: {
    fontSize: 16,
    color: "gray",
    marginBottom: 10,
  },
  price: {
    fontSize: 16,
    color: "black",
    fontWeight: "800",
    marginBottom: 10,
  },
  size: {
    fontSize: 16,
    color: "#555",
    fontWeight: "700",
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginLeft: 10,
    marginBottom: 20,
    gap: 10,
  },
  button: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#808080",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  selectedButton: {
    backgroundColor: "black",
  },
  buttonText: {
    color: "black",
    fontSize: 14,
    textAlign: "center",
  },
  selectedButtonText: {
    color: "white",
  },
  addToCartButton: {
    backgroundColor: "#000000",
    paddingVertical: 16,
    marginHorizontal: 20,
    alignItems: "center",
    marginBottom: 5,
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
  addToCartText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  iconContainer: {
    position: "absolute",
    top: 20,
    right: 20,
    flexDirection: "column",
    zIndex: 1,
    gap: 15,
  },
  iconButton: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 50,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  cartBadge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#E91E63",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
  },
  cartBadgeText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "700",
  },
  animatedBox: {
    position: "absolute",
    bottom: 400,
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: "white",
    padding: 25,
    opacity: 0.9,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  animatedContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  boxImage: {
    width: 100,
    height: 100,
    marginRight: 10,
  },
  animatedTextContainer: {
    flexDirection: "column",
  },
  animatedDescription: {
    fontSize: 14,
    fontWeight: "bold",
    color: "black",
  },
  animatedPrice: {
    fontSize: 14,
    color: "gray",
  },
  animatedSize: {
    fontSize: 14,
    color: "black",
    fontWeight: "bold",
  },
});

export default AddToBag;
