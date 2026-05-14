import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useWishlist } from "../../components/WishlistContext";
import nike from "../../assets/Data/nike.json";
import adidas from "../../assets/Data/adidas.json";
import zara from "../../assets/Data/zara.json";
import hm from "../../assets/Data/hm.json";
import levis from "../../assets/Data/levis.json";

const { width } = Dimensions.get("window");
const CARD_W = (width - 48) / 2;

const brandDataMap: Record<string, any[]> = {
  nike,
  adidas,
  zara,
  "h&m": hm,
  levis,
};

const BRAND_LABELS: Record<string, string> = {
  nike: "Nike",
  adidas: "Adidas",
  zara: "Zara",
  "h&m": "H&M",
  levis: "Levi's",
};

export default function BrandPage() {
  const { brand } = useLocalSearchParams<{ brand: string }>();
  const router = useRouter();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [currentBrand, setCurrentBrand] = useState(brand as string);

  const data = useMemo(() => brandDataMap[currentBrand] ?? [], [currentBrand]);
  const isLiked = (id: string) => wishlist.some((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>{BRAND_LABELS[currentBrand] ?? currentBrand.toUpperCase()}</Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Brand switcher */}
      <View style={styles.switcherWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.switcher}
        >
          {Object.keys(brandDataMap).map((b) => (
            <TouchableOpacity
              key={b}
              style={[styles.switcherBtn, currentBrand === b && styles.switcherBtnActive]}
              onPress={() => setCurrentBrand(b)}
              activeOpacity={0.75}
            >
              <Text style={[styles.switcherTxt, currentBrand === b && styles.switcherTxtActive]}>
                {BRAND_LABELS[b]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        numColumns={2}
        keyExtractor={(item: any) => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <TouchableOpacity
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
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.heartBtn}
              onPress={() =>
                isLiked(item.id)
                  ? removeFromWishlist(item.id)
                  : addToWishlist(item)
              }
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialIcons
                name={isLiked(item.id) ? "favorite" : "favorite-border"}
                size={20}
                color={isLiked(item.id) ? "#e91e63" : "#111"}
              />
            </TouchableOpacity>

            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={2}>{item.DES}</Text>
              <Text style={styles.price}>{item.PRICE}</Text>
            </View>
          </View>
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

  topTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111",
    letterSpacing: 0.5,
  },

  switcherWrapper: {
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },

  switcher: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },

  switcherBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
  },

  switcherBtnActive: {
    backgroundColor: "#111",
  },

  switcherTxt: {
    fontSize: 13,
    fontWeight: "600",
    color: "#777",
  },

  switcherTxtActive: {
    color: "#fff",
  },

  grid: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 40,
  },

  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 16,
  },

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

  image: {
    width: "100%",
    height: CARD_W * 1.25,
    resizeMode: "cover",
  },

  heartBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },

  info: {
    padding: 10,
  },

  name: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111",
    lineHeight: 17,
  },

  price: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111",
    marginTop: 4,
  },
});
