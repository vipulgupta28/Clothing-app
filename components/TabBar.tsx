import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";

export default function FloatingTabBar({ state, descriptors, navigation }: any) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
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

          const iconMap: any = {
            index: "home-outline",
            wishlist: "heart-outline",
            orders: "receipt-outline",
            account: "person-outline",
            cart: "shopping-cart",
          };

          return (
            <TouchableOpacity key={route.key} style={styles.tab} onPress={onPress}>
              {route.name === "cart" ? (
                <Feather
                  name="shopping-cart"
                  size={22}
                 
                />
              ) : (
                <Ionicons
                  name={iconMap[route.name]}
                  size={22}
              
                />
              )}

              <Text style={[styles.label]}>
                {route.name.charAt(0).toUpperCase() + route.name.slice(1)}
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
    bottom: 20,
    width: "100%",
    alignItems: "center",
  },

  container: {
    flexDirection: "row",
    height: 60,
    width: "92%",
    backgroundColor: "#fff",
    borderRadius: 40,
    borderWidth:1,
    borderColor:"gray",
    justifyContent: "space-around",
    alignItems: "center",

    // Shadow (iOS)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,

    // Shadow (Android)
    elevation: 20,
  },

  tab: {
    alignItems: "center",
    justifyContent: "center",
  },

  label: {
    fontSize: 11,
    marginTop: 2,
  },
});
