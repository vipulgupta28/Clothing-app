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
import { useRouter } from "expo-router";

type AccessoriesNavigationProp = StackNavigationProp<RootStackParamList>;
const { width } = Dimensions.get("window");

const CARD_WIDTH = width * 0.6;

const router = useRouter();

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
      "https://image.hm.com/assets/hm/66/5a/665ab4f594c54c71cabe924ebdc08f75844ef865.jpg?imwidth=396",
    brand: "H&M ACCESSORIES",
    title: "Minimal Ring Set",
    price: "₹399",
    tag: "NEW",
  },
  {
    id: "2",
    image:
      "https://image.hm.com/assets/hm/59/89/5989f827625e1bd2257be97519a5e0a1a2668993.jpg?imwidth=396",
    brand: "URBAN STYLE",
    title: "Stackable Rings",
    price: "₹349",
  },
  {
    id: "3",
    image:
      "https://image.hm.com/assets/hm/df/6a/df6ab72c7068a669f7fabd8893c49568ce42165a.jpg?imwidth=384",
    brand: "STREET FASHION",
    title: "Silver Chain Bracelet",
    price: "₹499",
    tag: "LIMITED",
  },
];

const Accessories: React.FC = () => {
  const navigation = useNavigation<AccessoriesNavigationProp>();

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
        <Text style={styles.heading}>ACCESSORIES</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <FlatList
        key="accessories-horizontal"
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
    width: width * 0.6,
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


export default Accessories;
