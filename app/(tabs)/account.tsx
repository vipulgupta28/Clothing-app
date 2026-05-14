import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const menuItems = [
  { icon: "person-outline" as const, label: "My Profile" },
  { icon: "bag-handle-outline" as const, label: "My Orders" },
  { icon: "location-outline" as const, label: "Saved Addresses" },
  { icon: "card-outline" as const, label: "Payment Methods" },
  { icon: "notifications-outline" as const, label: "Notifications" },
  { icon: "help-circle-outline" as const, label: "Help & Support" },
  { icon: "log-out-outline" as const, label: "Sign Out" },
];

export default function AccountTab() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>VG</Text>
          </View>
          <Text style={styles.name}>Vipul Gupta</Text>
          <Text style={styles.email}>vilulgupta2802@gmail.com</Text>
        </View>

        <View style={styles.section}>
          {menuItems.map((item, i) => (
            <TouchableOpacity key={i} style={styles.row} activeOpacity={0.7}>
              <View style={styles.iconWrapper}>
                <Ionicons name={item.icon} size={20} color="#111" />
              </View>
              <Text style={styles.rowText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  scroll: { paddingBottom: 100 },
  header: {
    alignItems: "center",
    paddingVertical: 36,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  avatarText: { color: "#fff", fontSize: 22, fontWeight: "700" },
  name: { fontSize: 20, fontWeight: "700", color: "#111" },
  email: { fontSize: 13, color: "#999", marginTop: 4 },
  section: { paddingTop: 8 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#f8f8f8",
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  rowText: { flex: 1, fontSize: 15, color: "#111", fontWeight: "500" },
});
