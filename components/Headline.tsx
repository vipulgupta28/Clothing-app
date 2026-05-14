import React, { useState, useRef } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated } from "react-native";

const categories = ["Clothing", "Pants", "Shoes", "Accessories", "Watches", "Bags"];

const Headline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const underlineX = useRef(new Animated.Value(0)).current;
  const underlineW = useRef(new Animated.Value(0)).current;
  const tabLayouts = useRef<{ x: number; width: number }[]>([]);

  const animateTo = (index: number) => {
    const layout = tabLayouts.current[index];
    if (!layout) return;
    Animated.parallel([
      Animated.spring(underlineX, {
        toValue: layout.x,
        useNativeDriver: false,
        damping: 18,
        stiffness: 220,
      }),
      Animated.spring(underlineW, {
        toValue: layout.width,
        useNativeDriver: false,
        damping: 18,
        stiffness: 220,
      }),
    ]).start();
  };

  const handlePress = (index: number) => {
    setActiveIndex(index);
    animateTo(index);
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
            activeOpacity={0.7}
            onLayout={(e) => {
              const { x, width } = e.nativeEvent.layout;
              tabLayouts.current[index] = { x, width };
              if (index === 0) {
                underlineX.setValue(x);
                underlineW.setValue(width);
              }
            }}
            style={styles.tab}
          >
            <Text style={[styles.text, activeIndex === index && styles.activeText]}>
              {item.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}

        <Animated.View
          style={[styles.underline, { left: underlineX, width: underlineW }]}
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
    paddingHorizontal: 16,
    alignItems: "center",
  },
  tab: {
    marginRight: 24,
    paddingVertical: 14,
  },
  text: {
    fontSize: 13,
    color: "#bbb",
    fontWeight: "600",
    letterSpacing: 0.8,
  },
  activeText: {
    color: "#000",
  },
  underline: {
    position: "absolute",
    bottom: 0,
    height: 2,
    backgroundColor: "#000",
    borderRadius: 1,
  },
});

export default Headline;
