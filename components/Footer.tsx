import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const BrandFooter: React.FC = () => {
  return (
   
    <>
    <View style={styles.container}>
      <Text style={styles.mainText}>India’s Smartest Way to Thrift</Text>
      <Text style={styles.subText}>Pre-Loved. Premium. Planet Friendly.</Text>
      </View>
      </>
  );
};


const styles = StyleSheet.create({
    container: {
      width: "100%",
      paddingVertical: 28,
      paddingHorizontal: 16,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 40,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    },
  
    mainText: {
      color: "#000",
      fontSize: 58,
      fontWeight: "800",
      letterSpacing: 1,
      textAlign: "left",
    },
  
    subText: {
      color: "#cfd8dc",
      marginTop: 6,
      fontSize: 13,
      textAlign: "center",
    },
  });
  

export default BrandFooter;
