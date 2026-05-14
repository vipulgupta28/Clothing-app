import React from "react";
import { View, Text, StyleSheet } from "react-native";

const BrandFooter: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.mainText}>India's Smartest{"\n"}Way to Thrift</Text>
      <Text style={styles.subText}>Pre-Loved. Premium. Planet Friendly.</Text>
      <View style={styles.divider} />
      <Text style={styles.copy}>© 2026 REBORNE. All rights reserved.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 48,
    paddingHorizontal: 20,
    paddingTop: 36,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },

  mainText: {
    color: "#111",
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.5,
    lineHeight: 42,
  },

  subText: {
    color: "#aaa",
    marginTop: 10,
    fontSize: 14,
    letterSpacing: 0.3,
  },

  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 24,
  },

  copy: {
    fontSize: 12,
    color: "#ccc",
    letterSpacing: 0.3,
  },
});

export default BrandFooter;
