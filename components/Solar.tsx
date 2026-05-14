import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
  TouchableOpacity,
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

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (index + 1) % slides.length;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
      setIndex(next);
    }, 3500);
    return () => clearInterval(interval);
  }, [index]);

  return (
    <View style={styles.wrapper}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(newIndex);
        }}
        scrollEventThrottle={16}
      >
        {slides.map((slide, i) => (
          <View key={i} style={styles.slide}>
            <Image source={{ uri: slide.image }} style={styles.image} />
            <View style={styles.overlay}>
              <View style={styles.overlayContent}>
                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.subtitle}>{slide.subtitle}</Text>
                <TouchableOpacity style={styles.ctaBtn} activeOpacity={0.85}>
                  <Text style={styles.ctaText}>VIEW COLLECTION</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === index ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
  },

  slide: {
    width,
    height: 300,
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.28)",
    justifyContent: "flex-end",
  },

  overlayContent: {
    padding: 24,
    paddingBottom: 36,
  },

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  subtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
    marginTop: 4,
    letterSpacing: 1,
  },

  ctaBtn: {
    alignSelf: "flex-start",
    marginTop: 14,
    borderWidth: 1.5,
    borderColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 6,
  },

  ctaText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },

  pagination: {
    position: "absolute",
    bottom: 16,
    right: 20,
    flexDirection: "row",
    gap: 6,
  },

  dot: {
    height: 4,
    borderRadius: 2,
  },

  dotActive: {
    width: 24,
    backgroundColor: "#fff",
  },

  dotInactive: {
    width: 8,
    backgroundColor: "rgba(255,255,255,0.45)",
  },
});

export default Solar;
