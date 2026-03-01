import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  Animated,
  ScrollView,
} from "react-native";

const { width } = Dimensions.get("window");

const slides = [
  {
    image:
      "https://static.zara.net/assets/public/516e/a36e/68b04b9ba0b4/6721a739f70d/03905832800-012-p/03905832800-012-p.jpg?ts=1711368734096&w=1670",
    title: "PRADA FULLBLACK",
    subtitle: "SUMMER COLLECTION",
  },
  {
    image:
      "https://static.zara.net/assets/public/7752/e197/892344bfaf4d/900ec131de5f/06103400250-a1/06103400250-a1.jpg?ts=1737564041580&w=534",
    title: "MODERN STREET",
    subtitle: "URBAN DROP",
  },
  {
    image:
      "https://static.zara.net/assets/public/516e/a36e/68b04b9ba0b4/6721a739f70d/03905832800-012-p/03905832800-012-p.jpg?ts=1711368734096&w=1670",
    title: "PRADA FULLBLACK",
    subtitle: "SUMMER COLLECTION",
  },
  {
    image:
      "https://static.zara.net/assets/public/7752/e197/892344bfaf4d/900ec131de5f/06103400250-a1/06103400250-a1.jpg?ts=1737564041580&w=534",
    title: "MODERN STREET",
    subtitle: "URBAN DROP",
  },
];

const Solar: React.FC = () => {
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  // 🔁 Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (index + 1) % slides.length;
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
      setIndex(nextIndex);
    }, 3500);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <View>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(e) => {
          const newIndex = Math.round(
            e.nativeEvent.contentOffset.x / width
          );
          setIndex(newIndex);
        }}
      >
        {slides.map((slide, i) => (
          <View key={i} style={styles.slide}>
            <Image source={{ uri: slide.image }} style={styles.image} />

            {/* Overlay */}
            <View style={styles.overlay}>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.subtitle}>{slide.subtitle}</Text>
              <Text style={styles.link}>VIEW COLLECTION →</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Pagination Bars */}
      <View style={styles.pagination}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.bar,
              { opacity: i === index ? 1 : 0.3 },
            ]}
          />
        ))}
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  slide: {
    width,
    height: 260,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    bottom: 40,
    left: 20,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#fff",
    fontSize: 22,
    marginVertical: 4,
  },
  link: {
    color: "#fff",
    marginTop: 10,
    fontSize: 14,
    letterSpacing: 1,
  },
  pagination: {
    position: "absolute",
    bottom: 12,
    right: 20,
    flexDirection: "row",
  },
  bar: {
    width: 28,
    height: 3,
    backgroundColor: "#000",
    marginHorizontal: 3,
  
  },
});


export default Solar;


