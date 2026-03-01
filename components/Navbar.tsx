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
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";


import { StackNavigationProp } from "@react-navigation/stack";
import { useCart } from "./CartContext";
import { RootStackParamList } from "../types";

import { Feather, Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

type NavbarNavigationProp = StackNavigationProp<RootStackParamList>;

const Navbar: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [dropdowns, setDropdowns] = useState<{ [key: string]: boolean }>({});
  const navigation = useNavigation<NavbarNavigationProp>();
  const { cartCount } = useCart();
  const slideAnim = useRef(new Animated.Value(-width * 0.85)).current;
  const dropdownHeights = useRef<{ [key: string]: Animated.Value }>({});

  const router = useRouter()

  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -width * 0.85,
      duration: 200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => setIsSidebarOpen(false));
  };

  const toggleDropdown = (category: string) => {
    if (!dropdownHeights.current[category]) {
      dropdownHeights.current[category] = new Animated.Value(0);
    }

    const isOpen = dropdowns[category];
    const targetHeight = isOpen ? 0 : 120;

    Animated.timing(dropdownHeights.current[category], {
      toValue: targetHeight,
      duration: 300,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();

    setDropdowns((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const navigateAndCloseSidebar = (screen: keyof RootStackParamList) => {
    closeSidebar();
    // Type assertion needed because TypeScript can't narrow dynamic screen names
    navigation.navigate(screen as never);
  };

  const renderDropdownItems = (category: string) => {
    const items: { [key: string]: string[] } = {
      Men: ["T-Shirts", "Shirts", "Jeans", "Jackets"],
      Women: ["Dresses", "Tops", "Skirts", "Handbags"],
      Accessories: ["Belts", "Watches", "Sunglasses", "Hats"],
      Sneakers: ["Running Shoes", "Casual Shoes", "Formal Shoes"],
    };

    return items[category].map((item, index) => (
      <TouchableOpacity
        key={index}
        onPress={() => navigateAndCloseSidebar("ProductsPage")}
      >
        <Text style={styles.dropdownText}>{item}</Text>
      </TouchableOpacity>
    ));
  };

  return (
    <>
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View style={styles.navbar}>
          
          {/* Left Hamburger */}
          <TouchableOpacity style={styles.leftIcon} onPress={openSidebar}>
            <Feather name="menu" size={26} color="#111" />
          </TouchableOpacity>

          {/* Center Logo */}
          <View style={styles.logoWrapper} pointerEvents="none">
            <Text style={styles.logo}>REBORNE</Text>
          </View>

          {/* Right Icons */}
          <View style={styles.rightIcons}>
          <TouchableOpacity onPress={() => router.push("/search")}>
  <Ionicons name="search-outline" size={24} color="#111" />
</TouchableOpacity>


            <TouchableOpacity onPress={() => router.push("/cart")} style={{ marginLeft: 18 }}>
              <Feather name="shopping-bag" size={23} color="#111" />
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
             {/* HEADER */}
<View style={styles.sidebarHeader}>
  <Text style={styles.brand}>REBORNE</Text>
</View>

{/* SHOP SECTION */}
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
        size={14}
        color="#666"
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

{/* ACCOUNT SECTION */}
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

{/* CONTENT SECTION */}
<Text style={styles.sectionTitle}>EXPLORE</Text>

<TouchableOpacity style={styles.menuItem}>
  <Text style={styles.menuText}>Blogs</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.menuItem}>
  <Text style={styles.menuText}>Newsletter</Text>
</TouchableOpacity>

{/* FOOTER */}
<View style={styles.sidebarFooter}>
  <Text style={styles.footerText}>© 2026 Apollo</Text>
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
    height: 60,
    justifyContent: "center",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  leftIcon: {
    position: "absolute",
    left: 16,
  },

  logoWrapper: {
    position: "absolute",
    alignSelf: "center",
  },

  logo: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#111",
  },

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

  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  overlay: {
    flex: 1,
    flexDirection: "row",
  },

  overlayTouchArea: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sidebarContainer: {
    flex: 1,
   
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-start",
  },
  sidebar: {
    width: width * 0.85,
    height: "100%",
    
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  
  sidebarHeader: {
    marginBottom: 25,
  },
  
  brand: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
  },
  
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#888",
    letterSpacing: 1,
    marginTop: 25,
    marginBottom: 10,
  },
  
  dropdownButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  
  sidebarText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#111",
  },
  
  dropdownContainer: {
    overflow: "hidden",
    paddingLeft: 10,
  },
  
  dropdownText: {
    fontSize: 18,
    fontWeight:600,
    color: "red",
    paddingVertical: 8,
  },
  
  menuItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  
  menuText: {
    fontSize: 15,
    color: "#222",
  },
  
  sidebarFooter: {
    marginTop: 40,
    alignItems: "center",
  },
  
  footerText: {
    fontSize: 12,
    color: "#aaa",
  },
  
});

export default Navbar;
