"use client"

import { useMemo, useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from "react-native"
import { useNavigation } from "@react-navigation/native"

import Ionicons from "react-native-vector-icons/Ionicons"


const COLORS = {
  primary: "#FF5722", // warm orange
  accent: "#FF7043", // lighter orange
  bgLight: "#FFF8F3", // very light warm background
  bg: "#FFFFFF", // white
  textPrimary: "#212121", // dark grey for text
  textSecondary: "#757575", // medium grey
  muted: "#BDBDBD", // muted grey
  shadowColor: "#FF7043",
  error: "#d32f2f",
  success: "#388E3C",
}

const shadow = Platform.select({
  ios: {
    shadowColor: COLORS.shadowColor,
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  android: {
    elevation: 6,
  },
})

const MethodChip = ({ label, selected, onPress, accessibilityLabel }) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      android_ripple={{ color: "#FFCCBC", borderless: false }}
      style={[
        styles.chip,
        selected ? styles.chipSelected : styles.chipUnselected,
        shadow,
      ]}
    >
      <Text style={[styles.chipText, selected ? styles.chipTextSelected : styles.chipTextUnselected]}>{label}</Text>
    </Pressable>
  )
}

export default function PaymentScreen({ route, onSuccess, onCancel }) {
  const { totalAmount = 0, itemsCount = 1, selectedAddress, products } = route?.params || {}

  const navigation = useNavigation()
  const [method, setMethod] = useState("Card")
  const [nameOnCard, setNameOnCard] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [expiry, setExpiry] = useState("")
  const [cvv, setCvv] = useState("")
  const [upiId, setUpiId] = useState("")
  const [processing, setProcessing] = useState(false)

  const isCardValid = useMemo(() => {
    const num = cardNumber.replace(/\s+/g, "")
    const exp = expiry.trim()
    const cv = cvv.trim()
    return (
      nameOnCard.trim().length >= 2 &&
      /^\d{16}$/.test(num) &&
      /^(\d{2})\/(\d{2})$/.test(exp) &&
      /^\d{3,4}$/.test(cv)
    )
  }, [nameOnCard, cardNumber, expiry, cvv])

  const isUpiValid = useMemo(() => {
    return /^[\w.-]+@[\w.-]+$/.test(upiId.trim())
  }, [upiId])

  const canPay = useMemo(() => {
    if (method === "Card") return isCardValid
    if (method === "UPI") return isUpiValid
    if (method === "Cash") return true
    return false
  }, [method, isCardValid, isUpiValid])

  function formatCardNumber(value) {
    const digits = value.replace(/\D/g, "").slice(0, 16)
    const groups = digits.match(/.{1,4}/g) || []
    return groups.join(" ")
  }

  function handlePay() {
    if (!canPay || processing) return
    setProcessing(true)

    setTimeout(() => {
      setProcessing(false)

      navigation.navigate("PaymentSuccess", {
        totalAmount,
        itemsCount,
        method,
        products,
        selectedAddress,
      })

      onSuccess &&
        onSuccess({
          amount: totalAmount,
          items: itemsCount,
          selectedAddress,
          method,
          orderId: "ORD-" + Math.floor(100000 + Math.random() * 900000),
        })
    }, 1400)
  }

  return (
    <KeyboardAvoidingScreen>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.headerBtn, pressed && { opacity: 0.6 }]}
          >
            {/* Using Ionicons back arrow if available */}
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Checkout</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Order summary */}
        <View style={[styles.card, shadow, { marginTop: 20 }]}>
          <View style={styles.rowBetween}>
            <Text style={styles.mutedText}>Items</Text>
            <Text style={styles.textPrimary}>{itemsCount}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.rowBetween}>
            <Text style={styles.mutedText}>Subtotal</Text>
            <Text style={styles.textPrimary}>₹{totalAmount.toFixed(2)}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.mutedText}>Delivery</Text>
            <Text style={styles.textPrimary}>₹0.00</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.mutedText}>Tax</Text>
            <Text style={styles.textPrimary}>₹{(totalAmount * 0.08).toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{(totalAmount * 1.08).toFixed(2)}</Text>
          </View>
        </View>

        {/* Payment method */}
        <Text style={styles.sectionLabel}>Payment Method</Text>
        <View style={styles.chipsRow}>
          {["Card", "UPI", "Cash"].map((m) => (
            <MethodChip
              key={m}
              label={m}
              selected={method === m}
              onPress={() => setMethod(m)}
              accessibilityLabel={`Pay with ${m}`}
            />
          ))}
        </View>

        {/* Method-specific fields */}
        {method === "Card" && (
          <View style={[styles.card, shadow]}>
            <LabeledField label="Name on Card">
              <TextInput
                value={nameOnCard}
                onChangeText={setNameOnCard}
                placeholder="Jane Doe"
                placeholderTextColor={COLORS.muted}
                style={styles.input}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </LabeledField>
            <LabeledField label="Card Number">
              <TextInput
                value={cardNumber}
                onChangeText={(v) => setCardNumber(formatCardNumber(v))}
                placeholder="1234 5678 9012 3456"
                placeholderTextColor={COLORS.muted}
                style={styles.input}
                keyboardType="numeric"
                maxLength={19}
                returnKeyType="next"
              />
            </LabeledField>
            <View style={styles.rowGap}>
              <View style={{ flex: 1 }}>
                <LabeledField label="Expiry (MM/YY)">
                  <TextInput
                    value={expiry}
                    onChangeText={setExpiry}
                    placeholder="09/27"
                    placeholderTextColor={COLORS.muted}
                    style={styles.input}
                    keyboardType="numeric"
                    maxLength={5}
                    returnKeyType="next"
                  />
                </LabeledField>
              </View>
              <View style={{ width: 12 }} />
              <View style={{ flex: 1 }}>
                <LabeledField label="CVV">
                  <TextInput
                    value={cvv}
                    onChangeText={setCvv}
                    placeholder="123"
                    placeholderTextColor={COLORS.muted}
                    style={styles.input}
                    keyboardType="numeric"
                    secureTextEntry
                    maxLength={4}
                    returnKeyType="done"
                  />
                </LabeledField>
              </View>
            </View>
            <Text style={styles.secureNote}>
              Your payment info is encrypted and never stored.
            </Text>
          </View>
        )}

        {method === "UPI" && (
          <View style={[styles.card, shadow]}>
            <LabeledField label="UPI ID">
              <TextInput
                value={upiId}
                onChangeText={setUpiId}
                placeholder="yourname@bank"
                placeholderTextColor={COLORS.muted}
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </LabeledField>
            <Text style={styles.secureNote}>
              We’ll request a payment through your UPI app.
            </Text>
          </View>
        )}

        {method === "Cash" && (
          <View style={[styles.card, shadow]}>
            <Text style={styles.textPrimary}>
              Pay in cash upon delivery. Please prepare the exact amount to make it quick and easy.
            </Text>
          </View>
        )}

        {/* Pay button */}
        <Pressable
          onPress={handlePay}
          disabled={!canPay || processing}
          accessibilityRole="button"
          accessibilityLabel="Pay securely"
          style={({ pressed }) => [
            styles.payBtn,
            !canPay || processing ? { opacity: 0.6 } : null,
            pressed ? { transform: [{ scale: 0.97 }] } : null,
          ]}
        >
          <Text style={styles.payText}>Pay Securely</Text>
        </Pressable>
      </ScrollView>

      {/* Processing overlay */}
      {processing && (
        <View style={styles.processing}>
          <View style={[styles.processingCard, shadow]}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.processingText}>Processing payment…</Text>
          </View>
        </View>
      )}
    </KeyboardAvoidingScreen>
  )
}

function KeyboardAvoidingScreen({ children }) {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      >
        {children}
      </KeyboardAvoidingView>
    </View>
  )
}

function LabeledField({ label, children }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 36,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },

  card: {
    backgroundColor: COLORS.bg,
    borderRadius: 20,
    padding: 20,
    marginTop: 12,
    shadowColor: COLORS.shadowColor,
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  totalRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.muted,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  totalLabel: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: "700",
  },
  totalValue: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: "900",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.bgLight,
    marginVertical: 8,
  },
  textPrimary: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: "500",
  },
  mutedText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  sectionLabel: {
    marginTop: 24,
    marginBottom: 12,
    color: COLORS.textPrimary,
    fontWeight: "800",
    fontSize: 18,
  },

  chipsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    minWidth: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipUnselected: {
    backgroundColor: COLORS.bgLight,
    borderColor: COLORS.muted,
  },
  chipText: {
    fontWeight: "700",
    fontSize: 15,
  },
  chipTextSelected: {
    color: COLORS.bg,
  },
  chipTextUnselected: {
    color: COLORS.textPrimary,
  },

  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.muted,
    paddingHorizontal: 16,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.bg,
    fontSize: 16,
    fontWeight: "500",
  },
  fieldLabel: {
    color: COLORS.textSecondary,
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "600",
  },
  secureNote: {
    marginTop: 8,
    color: COLORS.textSecondary,
    fontSize: 13,
    fontStyle: "italic",
  },

  payBtn: {
    marginTop: 24,
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  payText: {
    color: COLORS.bg,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  processing: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  processingCard: {
    backgroundColor: COLORS.bg,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    minWidth: 240,
  },
  processingText: {
    color: COLORS.textPrimary,
    marginTop: 16,
    fontWeight: "700",
    fontSize: 16,
  },

  rowGap: {
    flexDirection: "row",
    alignItems: "center",
  },
})