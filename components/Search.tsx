import React, { useState, useMemo } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import productData from "../assets/Data/MenTshirts.json";
import { Product } from "../types";
import { Ionicons } from "@expo/vector-icons";

const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const router = useRouter();

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return (productData as Product[]).filter(
      (product) =>
        product.DES.toLowerCase().includes(query) ||
        product.PRICE.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleProductPress = (item: Product) => {
    router.push({
      pathname: "/addtobag",
      params: { image: item.URL, price: item.PRICE, description: item.DES, id: item.id },
    });
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.productItem}
      activeOpacity={0.85}
      onPress={() => handleProductPress(item)}
    >
      <Image source={{ uri: item.URL }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productDescription} numberOfLines={2}>
          {item.DES}
        </Text>
        <Text style={styles.productPrice}>{item.PRICE}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <View style={styles.searchWrapper}>
          <Ionicons name="search-outline" size={20} color="#777" />
          <TextInput
            placeholder="Search products"
            placeholderTextColor="#999"
            style={styles.searchBar}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={18} color="#bbb" />
            </TouchableOpacity>
          )}
        </View>

        {searchQuery.trim() && (
          <View style={styles.resultsContainer}>
            {filteredProducts.length > 0 ? (
              <FlatList
                data={filteredProducts}
                renderItem={renderProduct}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={styles.listContainer}
              />
            ) : (
              <View style={styles.noResultsContainer}>
                <Ionicons name="search-outline" size={48} color="#ddd" />
                <Text style={styles.noResultsText}>No products found</Text>
              </View>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 18,
    marginTop: 8,
  },
  searchBar: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#111",
    fontWeight: "500",
  },
  resultsContainer: { flex: 1 },
  listContainer: { paddingBottom: 30 },
  productItem: {
    flex: 1,
    margin: 6,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  productImage: { width: "100%", height: 200 },
  productInfo: { padding: 10 },
  productDescription: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111",
    lineHeight: 18,
  },
  productPrice: {
    fontSize: 14,
    color: "#000",
    fontWeight: "700",
    marginTop: 4,
  },
  noResultsContainer: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  noResultsText: { fontSize: 15, color: "#aaa" },
});

export default Search;
