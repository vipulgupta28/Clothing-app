import React from "react";
import { ScrollView, StyleSheet } from "react-native";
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
  return (
    <SafeAreaView style={styles.safeArea}>
      <Navbar />
      <ScrollView contentContainerStyle={styles.container}>
        <Headline />
        <Solar />
        <Arrivals />
        <Accessories />
        <ShopByBrands />
        <StyleMoodboard />
        <Sale />
        <BrandFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { paddingBottom: 20 },
});
