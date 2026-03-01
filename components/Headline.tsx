import React, { useState, useRef } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated } from "react-native";

const categories = ["Clothing", "Pants", "Shoes", "Accessories", "Watches", "Bags"];

const Headline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const underlineAnim = useRef(new Animated.Value(0)).current;

  const handlePress = (index: number) => {
    setActiveIndex(index);
    Animated.spring(underlineAnim, {
      toValue: index * 100, // spacing between tabs
      useNativeDriver: false,
    }).start();
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {categories.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handlePress(index)}
            style={styles.tab}
          >
            <Text style={[styles.text, activeIndex === index && styles.activeText]}>
              {item.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Underline Indicator */}
        <Animated.View
          style={[
            styles.underline,
            { transform: [{ translateX: underlineAnim }] },
          ]}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    backgroundColor: "#fff",
  },
  container: {
    paddingHorizontal: 15,
    alignItems: "center",
  },
  tab: {
    marginRight: 28,
    paddingVertical: 14,
  },
  text: {
    fontSize: 14,
    color: "#999",
    fontWeight: "600",
    letterSpacing: 1,
  },
  activeText: {
    color: "#000",
  },
  underline: {
    position: "absolute",
    bottom: 0,
    left: 15,
    width: 70,
    height: 2,
    backgroundColor: "#000",
  },
});

export default Headline;
