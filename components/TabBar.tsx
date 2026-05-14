import React, { useEffect } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.92;
const NUM_TABS = 5;
const TAB_WIDTH = CONTAINER_WIDTH / NUM_TABS;
const PILL_W = TAB_WIDTH - 10;
const PILL_H = 40;

const ICONS: Record<string, { active: any; inactive: any }> = {
  index:    { active: "home",    inactive: "home-outline" },
  wishlist: { active: "heart",   inactive: "heart-outline" },
  orders:   { active: "receipt", inactive: "receipt-outline" },
  account:  { active: "person",  inactive: "person-outline" },
};

const LABELS: Record<string, string> = {
  index:    "Home",
  wishlist: "Saved",
  cart:     "Bag",
  orders:   "Orders",
  account:  "Me",
};

export default function FloatingTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const indicatorX = useSharedValue(0);

  useEffect(() => {
    indicatorX.value = withSpring(state.index * TAB_WIDTH, {
      damping: 22,
      stiffness: 280,
      mass: 0.7,
    });
  }, [state.index]);

  const pillStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: indicatorX.value + (TAB_WIDTH - PILL_W) / 2 },
    ],
  }));

  const bottomOffset = Math.max(insets.bottom, 16);

  return (
    <View
      style={[styles.wrapper, { bottom: bottomOffset }]}
      pointerEvents="box-none"
    >
      <View style={styles.container}>
        {/* Sliding black pill — clipped inside the bar */}
        <Animated.View style={[styles.pill, pillStyle]} />

        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tab}
              onPress={onPress}
              activeOpacity={0.75}
            >
              {route.name === "cart" ? (
                <Feather
                  name="shopping-bag"
                  size={20}
                  color={isFocused ? "#fff" : "#aaa"}
                />
              ) : (
                <Ionicons
                  name={
                    isFocused
                      ? ICONS[route.name]?.active
                      : ICONS[route.name]?.inactive
                  }
                  size={20}
                  color={isFocused ? "#fff" : "#aaa"}
                />
              )}
              <Text style={[styles.label, isFocused && styles.activeLabel]}>
                {LABELS[route.name] ?? route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },

  container: {
    flexDirection: "row",
    height: 62,
    width: CONTAINER_WIDTH,
    backgroundColor: "#fff",
    borderRadius: 36,
    borderWidth: 1,
    borderColor: "#eaeaea",
    alignItems: "center",
    overflow: "hidden",

    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,

    // Android elevation (not clipped because overflow:hidden only clips children, not the shadow on Android API 21+)
    elevation: Platform.OS === "android" ? 12 : 0,
  },

  pill: {
    position: "absolute",
    left: 0,
    top: (62 - PILL_H) / 2,
    width: PILL_W,
    height: PILL_H,
    backgroundColor: "#111",
    borderRadius: 22,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    paddingVertical: 6,
  },

  label: {
    fontSize: 10,
    color: "#bbb",
    fontWeight: "500",
    marginTop: 3,
  },

  activeLabel: {
    color: "#fff",
    fontWeight: "600",
  },
});
