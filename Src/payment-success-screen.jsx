import { View, Text, StyleSheet, Pressable, Platform } from "react-native"
import { useNavigation,useRoute } from "@react-navigation/native"

const COLORS = {
  primary: "#16a34a", // green
  accent: "#f59e0b", // amber
  bg: "#ffffff", // white
  text: "#111827", // near-black
  muted: "#6b7280", // gray-500
}

const shadow = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  android: { elevation: 4 },
})

export default function PaymentSuccessScreen({ route, onContinue, onOrders }) {
    const { totalAmount = 0, itemsCount = 0, orderId = "ORD-123456",  selectedAddress,products } = route?.params || {}

    const navigation=useNavigation()
  return (
    <View style={styles.container}>
      <View style={[styles.card, shadow]}>
        <View style={styles.checkWrap}>
          <View style={styles.checkCircle}>
            <Text style={styles.checkMark}>✓</Text>
          </View>
        </View>

        <Text style={styles.title}>Payment Successful</Text>
        <Text style={styles.subtitle}>Thank you! Your order is confirmed and will be on its way shortly.</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Order ID</Text>
          <Text style={styles.metaValue}>{orderId}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Items</Text>
          <Text style={styles.metaValue}>{itemsCount}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Total Paid</Text>
          <Text style={[styles.metaValue, { color: COLORS.primary }]}>₹ {totalAmount.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.actions}>
      <Pressable
  onPress={() => {
    if (onContinue) onContinue();
    navigation.navigate('Recipe');
  }}
  accessibilityRole="button"
  accessibilityLabel="Continue Shopping"
  style={({ pressed }) => [
    styles.primaryBtn,
    pressed ? { transform: [{ scale: 0.98 }] } : null
  ]}
>

          <Text style={styles.primaryBtnText}>Continue Shopping</Text>
        </Pressable>

        <Pressable
        
        onPress={() => {
          navigation.navigate('History', {
            order: {
              id: orderId,
              itemsCount: itemsCount,
              totalAmount: totalAmount,
              deliveryAddress: selectedAddress, // selected address pass kar rahe
              paymentMethod: "UPI", // agar aapke paas payment method hai
              date: new Date().toLocaleString(), // order date
              products
            }
          });
        }}
          accessibilityRole="button"
          accessibilityLabel="View My Orders"
          style={({ pressed }) => [styles.secondaryBtn, pressed ? { opacity: 0.85 } : null]}
        >
          <Text style={styles.secondaryBtnText}>View My Orders</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    padding: 16,
    paddingTop: 32,
  },
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  checkWrap: {
    marginTop: 6,
    marginBottom: 12,
  },
  checkCircle: {
    width: 84,
    height: 84,
    borderRadius: 999,
    backgroundColor: "rgba(22,163,74,0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  checkMark: {
    color: COLORS.primary,
    fontSize: 44,
    fontWeight: "800",
    lineHeight: 44,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
    marginTop: 6,
  },
  subtitle: {
    color: COLORS.muted,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 10,
    lineHeight: 20,
  },
  metaRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E7EB",
  },
  metaLabel: {
    color: COLORS.muted,
    fontSize: 14,
  },
  metaValue: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
  },

  actions: {
    marginTop: 16,
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: '#ff6700',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  secondaryBtn: {
    backgroundColor: "#F3F4F6",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryBtnText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
  },
})
