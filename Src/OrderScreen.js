import React from "react"
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  Platform,
} from "react-native"
import { useCart } from "./component/CartContext"
import { useNavigation } from "@react-navigation/native"

const palette = {
  primary: "#FF6B3D",
  primaryLight: "#FF8A5B",
  bg: "#F8FAFC",
  card: "#FFFFFF",
  text: "#111827",
  muted: "#6B7280",
  success: "#16A34A",
  danger: "#DC2626",
  orange: "#FF6B3D",
  lightGray: "#F3F4F6",
  shadowColor: "#000",
}

export default function OrderScreen() {
  const { cartItems, addToCart, removeFromCart } = useCart()
  const navigation = useNavigation()

  const totalAmount = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16, paddingBottom: 160 }}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Your Order</Text>
            <Text style={styles.headerSubtitle}>
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in cart
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Image
              source={{ uri: "https://picsum.photos/seed/empty/180" }}
              style={styles.emptyImage}
            />
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySubtitle}>Add some tasty recipes to get started.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Image source={{ uri: item.image || "https://picsum.photos/100" }} style={styles.productImage} />

            <View style={styles.itemDetails}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name}
              </Text>

              <View style={styles.itemMetaRow}>
                <Text style={styles.itemPrice}>₹ {item.price.toFixed(2)}</Text>
         
              </View>
            </View>

            <View style={styles.qtyPill}>
              <TouchableOpacity
                onPress={() => removeFromCart(item.id)}
                style={styles.qtyBtnRound}
                accessibilityLabel="Decrease quantity"
                activeOpacity={0.7}
              >
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <View style={styles.qtyCountContainer}>
                <Text style={styles.qtyText}>{item.quantity}</Text>
              </View>
              <TouchableOpacity
                onPress={() => addToCart(item)}
                style={styles.qtyBtnRound}
                accessibilityLabel="Increase quantity"
                activeOpacity={0.7}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.totalBar}>
        <View style={styles.totalMeta}>
          <View>
            <Text style={styles.totalText}>Total: ₹ {totalAmount.toFixed(2)}</Text>
            <Text style={styles.totalCount}>
              {totalCount} {totalCount === 1 ? "item" : "items"}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.checkoutBtn, cartItems.length === 0 && styles.checkoutBtnDisabled]}
            disabled={cartItems.length === 0}
            onPress={() =>
              navigation.navigate("Address", {
                totalAmount,
                itemsCount: totalCount,
                products: cartItems,
              })
            }
            activeOpacity={0.8}
          >
            <Text style={styles.checkoutBtnText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  header: {
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: palette.text,
  },
  headerSubtitle: {
    marginTop: 4,
    color: palette.muted,
    fontWeight: "600",
    fontSize: 16,
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: palette.card,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: palette.shadowColor,
        shadowOpacity: 0.12,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 16,
    resizeMode: "cover",
  },
  itemDetails: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "center",
  },
  itemName: {
    fontWeight: "900",
    fontSize: 18,
    color: palette.text,
  },
  itemMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  itemPrice: {
    fontSize: 16,
    color: palette.primary,
    fontWeight: "900",
  },
  itemTotal: {
    fontSize: 14,
    color: palette.muted,
    fontWeight: "600",
    marginLeft: 12,
  },
  qtyPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,107,61,0.15)",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 6,
    marginTop:40

  },
  qtyBtnRound: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: palette.primary,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 6,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  qtyBtnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 20,
    lineHeight: 20,
  },
  qtyCountContainer: {
    minWidth: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: {
    fontWeight: "900",
    fontSize: 18,
    color: palette.text,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 72,
  },
  emptyImage: {
    width: 140,
    height: 140,
    borderRadius: 20,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: palette.text,
    marginBottom: 8,
  },
  emptySubtitle: {
    color: palette.muted,
    fontWeight: "600",
    fontSize: 16,
  },
  totalBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -5 },
    shadowRadius: 12,
    elevation: 10,
  },
  totalMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  totalText: {
    fontSize: 22,
    fontWeight: "900",
    color: palette.text,
  },
  totalCount: {
    color: palette.muted,
    fontWeight: "600",
    fontSize: 14,
    marginTop: 4,
  },
  checkoutBtn: {
    backgroundColor: palette.primary,
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 15,
    elevation: 8,
  },
  checkoutBtnDisabled: {
    opacity: 0.5,
  },
  checkoutBtnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 18,
  },
})