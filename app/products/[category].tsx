import React, { useMemo } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import productData from "../../assets/Data/MenTshirts.json";
import { Product } from "../../types";

const { width } = Dimensions.get("window");
const CARD_W = (width - 48) / 2;

export default function CategoryPage() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const router = useRouter();
  const products = useMemo(() => productData as Product[], []);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>
          {category ? String(category).toUpperCase() : "PRODUCTS"}
        </Text>
        <View style={{ width: 44 }} />
      </View>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.88}
            onPress={() =>
              router.push({
                pathname: "/addtobag",
                params: {
                  image: item.URL,
                  price: item.PRICE,
                  description: item.DES,
                  id: item.id,
                },
              })
            }
          >
            <Image source={{ uri: item.URL }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={2}>{item.DES}</Text>
              <Text style={styles.price}>{item.PRICE}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  backBtn: { width: 44, height: 44, justifyContent: "center" },
  topTitle: { fontSize: 16, fontWeight: "700", color: "#111", letterSpacing: 1 },
  grid: { paddingHorizontal: 12, paddingTop: 16, paddingBottom: 40 },
  columnWrapper: { justifyContent: "space-between", marginBottom: 16 },
  card: {
    width: CARD_W,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  image: { width: "100%", height: CARD_W * 1.25, resizeMode: "cover" },
  info: { padding: 10 },
  name: { fontSize: 12, fontWeight: "600", color: "#111", lineHeight: 17 },
  price: { fontSize: 13, fontWeight: "700", color: "#111", marginTop: 4 },
});
