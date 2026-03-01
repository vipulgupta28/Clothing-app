import React, { useMemo, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import nike from "../../assets/Data/nike.json";
import adidas from "../../assets/Data/adidas.json";
import zara from "../../assets/Data/zara.json";
import hm from "../../assets/Data/hm.json";
import levis from "../../assets/Data/levis.json";
import { MaterialIcons } from "@expo/vector-icons";
import { useWishlist } from "../../components/WishlistContext";

const brandDataMap: any = {
  nike,
  adidas,
  zara,
  "h&m": hm,
  "levis": levis,
};

export default function BrandPage() {
  const { brand } = useLocalSearchParams();
  const router = useRouter();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [currentBrand, setCurrentBrand] = useState(brand as string);

  const data = useMemo(() => brandDataMap[currentBrand] || [], [currentBrand]);

  const isLiked = (id: string) => wishlist.some((item) => item.id === id);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      
      {/* 🔁 BRAND SWITCHER */}
      <View style={styles.brandSwitcher}>
        {Object.keys(brandDataMap).map((b) => (
          <TouchableOpacity key={b} onPress={() => setCurrentBrand(b)}>
            <Text style={[styles.brandBtn, currentBrand === b && styles.activeBrand]}>
              {b.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={data}
        numColumns={2}
        keyExtractor={(item: any) => item.id}
        contentContainerStyle={{ padding: 14 }}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <TouchableOpacity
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
              style={styles.heart}
              onPress={() =>
                isLiked(item.id) ? removeFromWishlist(item.id) : addToWishlist(item)
              }
            >
              <MaterialIcons
                name={isLiked(item.id) ? "favorite" : "favorite-border"}
                size={22}
                color={isLiked(item.id) ? "#E91E63" : "#000"}
              />
            </TouchableOpacity>

            <Text style={styles.des}>{item.DES}</Text>
            <Text style={styles.price}>{item.PRICE}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  brandSwitcher: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  brandBtn: {
    fontSize: 14,
    color: "#777",
  },
  activeBrand: {
    color: "#000",
    fontWeight: "700",
  },
  card: {
    flex: 1,
    margin: 8,
  },
  image: {
    width: "100%",
    height: 240,
    borderRadius: 10,
  },
  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 30,
  },
  des: {
    marginTop: 8,
    fontWeight: "600",
  },
  price: {
    marginTop: 4,
    fontWeight: "700",
  },
});
