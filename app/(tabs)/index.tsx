import React, { useEffect, useRef } from "react";
import { Animated, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "@/components/Navbar";
import Headline from "@/components/Headline";
import Solar from "@/components/Solar";
import Arrivals from "@/components/Arrivals";
import Accessories from "@/components/Accessories";
import ShopByBrands from "@/components/Brands";
import StyleMoodboard from "@/components/Mood";
import Sale from "@/components/Sale";
import BrandFooter from "@/components/Footer";

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 380,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 380,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Navbar />
      <Animated.ScrollView
        contentContainerStyle={styles.container}
        style={{ opacity: fadeAnim, transform: [{ translateY }] }}
        showsVerticalScrollIndicator={false}
      >
        <Headline />
        <Solar />
        <Arrivals />
        <Accessories />
        <ShopByBrands />
        <StyleMoodboard />
        <Sale />
        <BrandFooter />
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { paddingBottom: 100 },
});
