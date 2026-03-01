import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types";

type SaleNavigationProp = StackNavigationProp<RootStackParamList>;
const { width } = Dimensions.get("window");

const CARD_WIDTH = width * 0.6;

interface ProductItem {
  id: string;
  image: string;
  brand: string;
  title: string;
  price: string;
  oldPrice: string;
  tag: string;
}

const products: ProductItem[] = [
  {
    id: "1",
    image:
      "https://image.hm.com/assets/hm/dc/07/dc07b884ea4cea4999788bbf361aafa12607529a.jpg?imwidth=396",
    brand: "URBAN STREET",
    title: "Oversized Street Tee",
    price: "₹799",
    oldPrice: "₹1499",
    tag: "50% OFF",
  },
  {
    id: "2",
    image:
      "https://image.hm.com/assets/hm/dc/07/dc07b884ea4cea4999788bbf361aafa12607529a.jpg?imwidth=396",
    brand: "MINIMAL FIT",
    title: "Classic Summer Shirt",
    price: "₹999",
    oldPrice: "₹1799",
    tag: "FLASH SALE",
  },
  {
    id: "3",
    image:
      "https://image.hm.com/assets/hm/dc/07/dc07b884ea4cea4999788bbf361aafa12607529a.jpg?imwidth=396",
    brand: "TECH STYLE",
    title: "Athleisure Joggers",
    price: "₹1199",
    oldPrice: "₹2299",
    tag: "48% OFF",
  },
];

const Sale: React.FC = () => {
  const navigation = useNavigation<SaleNavigationProp>();

  const renderItem = ({ item }: { item: ProductItem }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("AddToBag", {
          image: item.image,
          description: item.title,
          price: item.price,
          id: item.id,
        })
      }
    >
      <View style={styles.imageWrapper}>
        <Image source={{ uri: item.image }} style={styles.image} />

        <View style={styles.tag}>
          <Text style={styles.tagText}>{item.tag}</Text>
        </View>
      </View>

      <Text style={styles.brand}>{item.brand}</Text>
      <Text style={styles.title}>{item.title}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.oldPrice}>{item.oldPrice}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>SALE</Text>
        <Text style={styles.seeAll}>View all</Text>
      </View>

      <FlatList
        key="sale-horizontal"
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      marginTop: 35,
    },
  
    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      marginBottom: 18,
    },
  
    heading: {
      fontSize: 20,
      fontWeight: "700",
      letterSpacing: 1,
    },
  
    seeAll: {
      color: "#aaa",
      fontSize: 14,
    },
  
    card: {
      width: width * 0.6,
      marginRight: 16,
    },
  
    imageWrapper: {
      position: "relative",
    },
  
    image: {
      width: "100%",
      height: 260,
      borderRadius: 8,
    },
  
    tag: {
      position: "absolute",
      top: 10,
      left: 10,
      backgroundColor: "#e53935",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4,
    },
  
    tagText: {
      color: "#fff",
      fontSize: 10,
      fontWeight: "700",
    },
  
    brand: {
      fontSize: 10,
      color: "#888",
      marginTop: 10,
      textTransform: "uppercase",
    },
  
    title: {
      fontSize: 15,
      fontWeight: "700",
      marginTop: 4,
    },
  
    priceRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 6,
    },
  
    price: {
      fontSize: 15,
      fontWeight: "700",
      color: "#000",
    },
  
    oldPrice: {
      marginLeft: 8,
      fontSize: 13,
      color: "#888",
      textDecorationLine: "line-through",
    },
  });
  


export default Sale;
