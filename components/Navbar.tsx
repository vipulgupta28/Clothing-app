import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
  TouchableWithoutFeedback,
  StatusBar,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useCart } from "./CartContext";

const { width } = Dimensions.get("window");

const Navbar: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [dropdowns, setDropdowns] = useState<{ [key: string]: boolean }>({});
  const { cartCount } = useCart();
  const slideAnim = useRef(new Animated.Value(-width * 0.85)).current;
  const dropdownHeights = useRef<{ [key: string]: Animated.Value }>({});
  const router = useRouter();

  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -width * 0.85,
      duration: 200,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  const toggleDropdown = (category: string) => {
    if (!dropdownHeights.current[category]) {
      dropdownHeights.current[category] = new Animated.Value(0);
    }
    const isOpen = dropdowns[category];
    Animated.timing(dropdownHeights.current[category], {
      toValue: isOpen ? 0 : 130,
      duration: 260,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();
    setDropdowns((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const renderDropdownItems = (category: string) => {
    const items: { [key: string]: string[] } = {
      Men: ["T-Shirts", "Shirts", "Jeans", "Jackets"],
      Women: ["Dresses", "Tops", "Skirts", "Handbags"],
      Accessories: ["Belts", "Watches", "Sunglasses", "Hats"],
      Sneakers: ["Running Shoes", "Casual Shoes", "Formal Shoes"],
    };
    return items[category].map((item, index) => (
      <TouchableOpacity key={index} onPress={closeSidebar}>
        <Text style={styles.dropdownText}>{item}</Text>
      </TouchableOpacity>
    ));
  };

  return (
    <>
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View style={styles.navbar}>
          <TouchableOpacity style={styles.leftIcon} onPress={openSidebar}>
            <Feather name="menu" size={24} color="#111" />
          </TouchableOpacity>

          <View style={styles.logoWrapper} pointerEvents="none">
            <Text style={styles.logo}>REBORNE</Text>
          </View>

          <View style={styles.rightIcons}>
            <TouchableOpacity onPress={() => router.push("/search")}>
              <Ionicons name="search-outline" size={23} color="#111" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push("/cart")}
              style={{ marginLeft: 18 }}
            >
              <Feather name="shopping-bag" size={22} color="#111" />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      <Modal
        visible={isSidebarOpen}
        transparent
        animationType="none"
        onRequestClose={closeSidebar}
      >
        <TouchableWithoutFeedback onPress={closeSidebar}>
          <SafeAreaView style={styles.sidebarContainer}>
            <Animated.View
              style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}
            >
              <View style={styles.sidebarHeader}>
                <Text style={styles.brand}>REBORNE</Text>
              </View>

              <Text style={styles.sectionTitle}>SHOP</Text>

              {["Men", "Women", "Accessories", "Sneakers"].map((category, index) => (
                <View key={index}>
                  <TouchableOpacity
                    onPress={() => toggleDropdown(category)}
                    style={styles.dropdownButton}
                  >
                    <Text style={styles.sidebarText}>{category}</Text>
                    <FontAwesome
                      name={dropdowns[category] ? "chevron-up" : "chevron-down"}
                      size={13}
                      color="#999"
                    />
                  </TouchableOpacity>
                  <Animated.View
                    style={[
                      styles.dropdownContainer,
                      { height: dropdownHeights.current[category] || 0 },
                    ]}
                  >
                    {renderDropdownItems(category)}
                  </Animated.View>
                </View>
              ))}

              <Text style={styles.sectionTitle}>ACCOUNT</Text>
              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>My Account</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>My Orders</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>Wishlist</Text>
              </TouchableOpacity>

              <Text style={styles.sectionTitle}>EXPLORE</Text>
              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>Blogs</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>Newsletter</Text>
              </TouchableOpacity>

              <View style={styles.sidebarFooter}>
                <Text style={styles.footerText}>© 2026 REBORNE</Text>
              </View>
            </Animated.View>
          </SafeAreaView>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  navbar: {
    height: 58,
    justifyContent: "center",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  leftIcon: { position: "absolute", left: 16 },
  logoWrapper: { position: "absolute", alignSelf: "center" },
  logo: { fontSize: 20, fontWeight: "700", letterSpacing: 3, color: "#111" },
  rightIcons: {
    position: "absolute",
    right: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  cartBadge: {
    position: "absolute",
    top: -6,
    right: -8,
    backgroundColor: "#000",
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "700" },
  sidebarContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  sidebar: {
    width: width * 0.82,
    height: "100%",
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  sidebarHeader: { marginBottom: 28 },
  brand: { fontSize: 24, fontWeight: "700", letterSpacing: 2, color: "#111" },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#999",
    letterSpacing: 1.5,
    marginTop: 28,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  dropdownButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  sidebarText: { fontSize: 17, fontWeight: "500", color: "#111" },
  dropdownContainer: { overflow: "hidden", paddingLeft: 12 },
  dropdownText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#444",
    paddingVertical: 9,
  },
  menuItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuText: { fontSize: 15, color: "#222" },
  sidebarFooter: { marginTop: 48, alignItems: "center" },
  footerText: { fontSize: 12, color: "#ccc", letterSpacing: 1 },
});

export default Navbar;
