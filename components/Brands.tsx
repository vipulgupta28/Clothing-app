import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const brands = [
  {
    id: "1",
    name: "Nike",
    logo: "https://static.vecteezy.com/system/resources/thumbnails/019/956/200/small/nike-transparent-nike-free-free-png.png",
  },
  {
    id: "2",
    name: "Adidas",
    logo: "https://images.seeklogo.com/logo-png/16/2/adidas-logo-png_seeklogo-168370.png",
  },
  {
    id: "3",
    name: "Zara",
    logo: "https://download.logo.wine/logo/Zara_(retailer)/Zara_(retailer)-Logo.wine.png",
  },
  {
    id: "4",
    name: "H&M",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/1280px-H%26M-Logo.svg.png",
  },
  {
    id: "5",
    name: "Levi's",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Levi%27s_logo.svg/960px-Levi%27s_logo.svg.png",
  },
];

const ShopByBrands: React.FC = () => {
  const navigation = useNavigation();

  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>SHOP BY BRANDS</Text>
      </View>

      <FlatList
        data={brands}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity
          style={styles.brandCard}
          onPress={() =>
            router.push({
              pathname: "/brand/[brand]",
              params: { brand: item.name.toLowerCase() },
            })
          }
        >
        
            <View style={styles.logoWrapper}>
              <Image source={{ uri: item.logo }} style={styles.logo} />
            </View>
            <Text style={styles.brandName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};


const styles = StyleSheet.create({
    container: {
      marginTop: 35,
    },
  
    headerRow: {
      paddingHorizontal: 16,
      marginBottom: 16,
    },
  
    heading: {
      fontSize: 20,
      fontWeight: "700",
      letterSpacing: 1,
    },
  
    brandCard: {
      alignItems: "center",
      marginRight: 18,
    },
  
    logoWrapper: {
      width: 80,
      height: 80,
      borderRadius: 35,
      backgroundColor: "#f5f5f5",
      justifyContent: "center",
      alignItems: "center",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
  
    logo: {
      width: 50,
      height: 50,
      resizeMode: "contain",
    },
  
    brandName: {
      marginTop: 8,
      fontSize: 13,
      fontWeight: "600",
    },
  });
  

export default ShopByBrands;

