import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width / 2 - 18;

const items = [
  {
    id: "1",
    image:
      "https://image.hm.com/assets/hm/81/7e/817e10e532347643872af7ab0a2754cd5560dd73.jpg?imwidth=396",
    title: "Vintage Denim Jacket",
    price: "₹799",
  },
  {
    id: "2",
    image:
      "https://image.hm.com/assets/hm/36/96/3696f483efb022366323052f23a7858697ad03f3.jpg?imwidth=396",
    title: "Retro Graphic Tee",
    price: "₹349",
  },
  {
    id: "3",
    image:
      "https://image.hm.com/assets/hm/fb/c7/fbc7fb65d7cfdaa28959686d64b765fdaa9a6da2.jpg?imwidth=396",
    title: "Oversized Flannel Shirt",
    price: "₹599",
  },
  {
    id: "4",
    image:
      "https://image.hm.com/assets/hm/b1/20/b12032614ab1045387427949fa4a46be492c4e48.jpg?imwidth=396",
    title: "Vintage Cargo Pants",
    price: "₹699",
  },
];

const TreasureFinds: React.FC = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TREASURE WALL</Text>

      <FlatList
        key="treasure-wall"
        data={items}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.88}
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
            <ImageBackground
              source={{ uri: item.image }}
              style={styles.image}
              imageStyle={styles.imageBorderRadius}
            >
              <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.75)"]}
                style={StyleSheet.absoluteFillObject}
              />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>ONLY 1</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 30 },

  heading: {
    fontSize: 20,
    fontWeight: "800",
    paddingHorizontal: 16,
    marginBottom: 16,
    letterSpacing: 1,
  },

  listContent: {
    paddingHorizontal: 12,
  },

  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },

  card: {
    width: CARD_WIDTH,
    borderRadius: 14,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 300,
    justifyContent: "flex-end",
  },

  imageBorderRadius: {
    borderRadius: 14,
  },

  badge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#111",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  textContainer: {
    padding: 14,
  },

  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 20,
  },

  price: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginTop: 4,
  },
});

export default TreasureFinds;
