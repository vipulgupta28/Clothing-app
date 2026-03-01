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
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.6;

interface ProductItem {
  id: string;
  image: string;
  brand: string;
  title: string;
  price: string;
  tag?: string;
}

const products: ProductItem[] = [
  {
    id: "1",
    image:
      "https://image.hm.com/assets/hm/dc/07/dc07b884ea4cea4999788bbf361aafa12607529a.jpg?imwidth=396",
    brand: "COMFY OUTDOOR GARMENT",
    title: "PHANTOM SHELL COEXIST JACKET",
    price: "$921",
    tag: "LIMITED",
  },
  {
    id: "2",
    image:
      "https://image.hm.com/assets/hm/dc/07/dc07b884ea4cea4999788bbf361aafa12607529a.jpg?imwidth=396",
    brand: "MAHARISHI",
    title: "UTILITY POCKET SWEAT KIMONO",
    price: "$302",
    tag: "LAST STOCK",
  },
  {
    id: "3",
    image:
      "https://image.hm.com/assets/hm/dc/07/dc07b884ea4cea4999788bbf361aafa12607529a.jpg?imwidth=396",
    brand: "STREET ESSENTIAL",
    title: "OVERSIZED TECH TEE",
    price: "$149",
  },
];

const Arrivals: React.FC = () => {
  const router = useRouter();

  const renderItem = ({ item }: { item: ProductItem }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/addtobag",
          params: {
            image: item.image,
            description: item.title,
            price: item.price,
            id: item.id,
          },
        })
      }
    >
      <View style={styles.imageWrapper}>
        <Image source={{ uri: item.image }} style={styles.image} />
        {item.tag && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{item.tag}</Text>
          </View>
        )}
      </View>

      <Text style={styles.brand}>{item.brand}</Text>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>NEW ARRIVAL</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <FlatList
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
    marginTop: 30,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 20,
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
    width: CARD_WIDTH,
    marginRight: 16,
  },

  imageWrapper: {
    position: "relative",
  },

  image: {
    width: "100%",
    height: 260,
    borderRadius: 6,
  },

  tag: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "black",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  tagText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "600",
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

  price: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "600",
  },
});



export default Arrivals;
