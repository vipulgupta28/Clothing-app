import React, { useState, useMemo } from "react";
import { View, TextInput, StyleSheet, FlatList, Image, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import productData from "../assets/Data/MenTshirts.json";
import { Product, RootStackParamList } from "../types";
import { Ionicons } from "@expo/vector-icons";

type SearchNavigationProp = StackNavigationProp<RootStackParamList>;

const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const navigation = useNavigation<SearchNavigationProp>();

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }
    const query = searchQuery.toLowerCase();
    return (productData as Product[]).filter(
      (product) =>
        product.DES.toLowerCase().includes(query) ||
        product.PRICE.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleProductPress = (item: Product) => {
    navigation.navigate("AddToBag", {
      image: item.URL,
      price: item.PRICE,
      description: item.DES,
      id: item.id,
    });
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.productItem}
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
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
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
    safeArea: {
      flex: 1,
      backgroundColor: "#fff",
    },
  
    container: {
      flex: 1,
      backgroundColor: "#fff",
      paddingHorizontal: 16,
    },
  
    /* 🔍 PREMIUM SEARCH */
    searchWrapper: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#f1f1f1",
      borderRadius: 30,
      paddingHorizontal: 18,
      height: 52,
      marginBottom: 18,
  
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 3,
    },
  
    searchBar: {
      flex: 1,
      marginLeft: 10,
      fontSize: 16,
      color: "#111",
      fontWeight: "500",
      letterSpacing: 0.3,
    },
  
    resultsContainer: {
      flex: 1,
    },
  
    listContainer: {
      paddingBottom: 30,
    },
  
    /* 🛍 PRODUCT CARDS */
    productItem: {
      flex: 1,
      margin: 6,
      backgroundColor: "#fff",
      borderRadius: 14,
      overflow: "hidden",
  
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 12,
      elevation: 4,
    },
  
    productImage: {
      width: "100%",
      height: 210,
    },
  
    productInfo: {
      padding: 12,
    },
  
    productDescription: {
      fontSize: 14,
      fontWeight: "600",
      color: "#111",
      lineHeight: 20,
    },
  
    productPrice: {
      fontSize: 15,
      color: "#000",
      fontWeight: "700",
      marginTop: 6,
    },
  
    /* ❌ NO RESULT */
    noResultsContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  
    noResultsText: {
      fontSize: 15,
      color: "#999",
      letterSpacing: 0.5,
    },
  
  
});

export default Search;
