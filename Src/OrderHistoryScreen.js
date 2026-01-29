"use client";

import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
  Image,
  TouchableOpacity,
} from "react-native";
import { useRoute } from "@react-navigation/native";

const COLORS = {
  primary: "#FF6B3D",
  accent: "#4F46E5",
  bg: "#FFF7F0",
  card: "#FFFFFF",
  textDark: "#1F2937",
  textLight: "#6B7280",
  border: "#E5E7EB",
  success: "#16A34A",
  error: "#DC2626",
};

const shadow = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },
  android: { elevation: 6 },
});

export default function OrderDetailsScreen() {
  const route = useRoute();
  const { order } = route.params;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.header}>Order Details</Text>

        {/* Order Info Card */}
        <View style={[styles.card, shadow]}>
          <View style={styles.orderIdRow}>
            <Text style={styles.orderIdLabel}>Order ID:</Text>
            <Text style={styles.orderIdValue}>#{order.id}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Order Date</Text>
            <Text style={styles.value}>{order.date}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Delivery Address</Text>
            <Text style={styles.value}>{order.deliveryAddress?.details}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Payment Method</Text>
            <Text style={styles.value}>{order.paymentMethod}</Text>
          </View>
        </View>

        {/* Products Section */}
        <Text style={styles.sectionTitle}>Products</Text>
        {order.products.map((item, index) => (
          <View key={index} style={[styles.productCard, shadow]}>
            <View style={styles.productLeft}>
              <Image
                source={{ uri: item.image || "https://via.placeholder.com/70" }}
                style={styles.productImage}
              />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productDescription} numberOfLines={2}>
                  {item.description || "Delicious item from your order"}
                </Text>
                <View style={styles.productMeta}>
                  <Text style={styles.productQty}>Qty: {item.qty}</Text>
                  <Text style={styles.productPrice}>₹{item.price}</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.favoriteBtn}>
              <Text style={styles.favoriteBtnText}>♡</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Total Amount */}
        <View style={[styles.totalCard, shadow]}>
          <Text style={styles.totalLabel}>Total Paid</Text>
          <Text style={styles.totalValue}>₹ {order.totalAmount}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.primary,
    marginBottom: 24,
    letterSpacing: 0.7,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  orderIdRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingBottom: 8,
  },
  orderIdLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textDark,
  },
  orderIdValue: {
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.accent,
  },
  row: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textLight,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textDark,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.primary,
    marginBottom: 12,
  },
  productCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productLeft: {
    flexDirection: "row",
    flex: 1,
    alignItems: "center",
  },
  productImage: {
    width: 70,
    height: 70,
    borderRadius: 14,
    backgroundColor: "#eee",
  },
  productName: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.textDark,
  },
  productDescription: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: 4,
  },
  productMeta: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginTop: 8,
    gap: 24,
  },
  productQty: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.accent,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "900",
    color: COLORS.primary,
  },
  favoriteBtn: {
    padding: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: COLORS.accent,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },
  favoriteBtnText: {
    fontSize: 18,
    color: COLORS.accent,
  },
  totalCard: {
    marginTop: 28,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 28,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    opacity: 0.9,
  },
  totalValue: {
    fontSize: 28,
    fontWeight: "900",
    color: "#fff",
  },
});