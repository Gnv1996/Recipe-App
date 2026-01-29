"use client"

import React, { useMemo, useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
  StatusBar,
  Alert,
  PermissionsAndroid,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { useCart } from "./component/CartContext"
import Geolocation from "react-native-geolocation-service"
import Icon from "react-native-vector-icons/MaterialIcons"
import Loader from "./component/Loader"

export default function AddressScreen({ route }) {
  const navigation = useNavigation()
  const { totalAmount = 0, items = [] } = route?.params || {}
  const [loading, setLoading] = useState(false)
  const { addresses, selectedAddressId, addAddress, selectAddress, products = [] } = useCart()

  const getCurrentLocation = async () => {
    try {
        setLoading(true)
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Location Permission",
            message: "We need your location to auto-fill your address",
            buttonPositive: "Allow",
            buttonNegative: "Deny",
          }
        )
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            setLoading(false)
          Alert.alert(
            "Permission denied",
            "Location permission is required to auto-fill address"
          )
          return
        }
      }

      Geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          reverseGeocode(latitude, longitude)
        },
        (error) => {
          console.log(error)
          setLoading(false)
          Alert.alert("Error", "Unable to get location")
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      )
    } catch (err) {
        setLoading(false)
      console.log(err)
      Alert.alert("Error", "Something went wrong while fetching location")
    }
  }

  const reverseGeocode = async (lat, lon) => {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`

      const res = await fetch(url, {
        headers: {
          "User-Agent": "MyReactNativeApp/1.0",
          "Accept-Language": "en",
        },
      })

      const text = await res.text()
      let data
      try {
        data = JSON.parse(text)
      } catch (e) {
        console.log("Invalid JSON response:", text)
        setLoading(false)
        Alert.alert("Error", "Unable to fetch address from location")
        return
      }

      if (data?.display_name) {
        setNewAddress(data.display_name)
      } else {
        Alert.alert("Error", "Unable to fetch address from location")
      }
    } catch (err) {
      console.log(err)
      Alert.alert("Error", "Something went wrong while fetching address")
    }finally {
        setLoading(false) // stop loader
      }
  }

  const [newAddress, setNewAddress] = useState("")
  const MAX_LEN = 200

  const selectedAddress = useMemo(
    () => addresses?.find((a) => a.id === selectedAddressId),
    [addresses, selectedAddressId]
  )

  const formatCurrency = (n) =>
    `₹${(n || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`

  const handleSaveAddress = () => {
    if (!newAddress.trim()) return
    const created = addAddress({ label: "New Address", details: newAddress.trim() })
    try {
      if (created?.id) selectAddress(created.id)
    } catch {}
    setNewAddress("")
  }

  const handleProceed = () => {
    if (!selectedAddress) {
      Alert.alert("Select an address", "Please choose a delivery address to continue.")
      return
    }
    navigation.navigate("Payment", {
      totalAmount,
      items,
      selectedAddress,
      products,
    })
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <Icon name="arrow-back-ios" size={20} color={colors.primary} />
       
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          Select Delivery Address
        </Text>
        <View style={{ width: 64 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <Text style={styles.sectionTitle}>Saved Addresses</Text>
        
          {(!addresses || addresses.length === 0) && (
            <View style={styles.emptyWrap}>
              <View style={styles.emptyBadge}>
                <View style={styles.emptyDot} />
                <Text style={styles.emptyBadgeText}>No saved address</Text>
              </View>
              <Text style={styles.emptyHelp}>Add a delivery address below to place your order.</Text>
            </View>
          )}

          <FlatList
            data={addresses}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => {
              const isSelected = item.id === selectedAddressId
              return (
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  activeOpacity={0.85}
                  style={[styles.card, isSelected && styles.cardSelected]}
                  onPress={() => selectAddress(item.id)}
                >
                  <View style={styles.cardTop}>
                    <View style={[styles.radio, isSelected && styles.radioOn]}>
                      {isSelected && <View style={styles.radioDot} />}
                    </View>
                    <Text style={styles.cardLabel} numberOfLines={1}>
                      {item.label}
                    </Text>
                    {isSelected && (
                      <View style={styles.pill}>
                        <Text style={styles.pillText}>Selected</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.cardDetails} numberOfLines={3}>
                    {item.details}
                  </Text>
                </TouchableOpacity>
              )
            }}
            ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
            scrollEnabled={false}
            ListEmptyComponent={null}
          />
        </View>

        <View style={styles.divider} />
        {loading && <Loader />}

        <View>
          <View style={styles.newAddressHeader}>
            <Text style={styles.sectionTitle}>Add New Address</Text>
            <TouchableOpacity onPress={getCurrentLocation} style={styles.gpsBtn} activeOpacity={0.7}>
              <Icon name="gps-fixed" size={24} color={colors.accent} />
            </TouchableOpacity>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              placeholder="House no, Street, Area, City, State, PIN"
              placeholderTextColor={colors.muted}
              value={newAddress}
              onChangeText={(t) => (t.length <= MAX_LEN ? setNewAddress(t) : null)}
              style={styles.input}
              multiline
              textAlignVertical="top"
              numberOfLines={4}
              selectionColor={colors.accent}
              underlineColorAndroid="transparent"
            />
            <View style={styles.helperRow}>
              <Text style={styles.helper}>Keep it precise and include landmark if possible.</Text>
              <Text style={styles.counter}>
                {newAddress.length}/{MAX_LEN}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            accessibilityRole="button"
            style={[styles.primaryBtn, !newAddress.trim() && styles.btnDisabled]}
            disabled={!newAddress.trim()}
            onPress={handleSaveAddress}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryBtnText}>Save & Select</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(totalAmount)}</Text>
        </View>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={handleProceed}
          style={[styles.ctaBtn, !selectedAddress && styles.btnDisabled]}
          disabled={!selectedAddress}
          activeOpacity={0.8}
        >
          <Text style={styles.ctaText}>Proceed to Payment</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

// ---------------- COLORS + SHADOW ----------------
const colors = {
  primary: "#FF5722",
  accent: "#FF7043",
  bg: "#FFF8F4",
  card: "#FFFFFF",
  text: "#1A1A1A",
  muted: "#9E9E9E",
  border: "#FFCCBC",
  success: "#4CAF50",
  warning: "#FF9800",
}

const shadow = Platform.select({
  ios: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  android: {
    elevation: 6,
  },
})

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    marginTop:-30,
    borderBottomColor: colors.border,
    ...shadow,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minWidth: 64,
  },
  backText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 16,
  },
  title: {
    flex: 1,
    textAlign: "center",
    color: colors.text,
    fontSize: 20,
    fontWeight: "900",
  },
  scrollContent: {
    padding: 20,
    gap: 20,
  },
  sectionTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  emptyWrap: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  emptyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  emptyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
  emptyBadgeText: {
    color: colors.text,
    fontWeight: "900",
    fontSize: 16,
  },
  emptyHelp: {
    color: colors.muted,
    fontSize: 14,
    textAlign: "center",
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
    ...shadow,
  },
  cardSelected: {
    borderColor: colors.accent,
    borderWidth: 2.5,
    backgroundColor: "#FFF3E0",
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 10,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
  },
  radioOn: {
    borderColor: colors.accent,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
  cardLabel: {
    flex: 1,
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  pillText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  cardDetails: {
    color: colors.muted,
    lineHeight: 24,
    fontSize: 15,
  },
  field: {
    gap: 12,
  },
  label: {
    color: colors.text,
    fontWeight: "900",
    fontSize: 16,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.accent,
    borderRadius: 16,
    padding: 18,
    backgroundColor: "#FFF",
    fontSize: 16,
    color: colors.text,
    minHeight: 110,
    textAlignVertical: "top",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  helperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  helper: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  counter: {
    color: colors.muted,
    fontWeight: "700",
    fontSize: 13,
  },
  primaryBtn: {
    marginTop: 16,
    backgroundColor: colors.accent,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 18,
    letterSpacing: 0.8,
  },
  btnDisabled: {
    opacity: 0.5,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
    ...shadow,
  },
  totalBox: {
    flex: 1,
  },
  totalLabel: {
    color: colors.muted,
    fontWeight: "700",
    marginBottom: 4,
    fontSize: 15,
  },
  totalValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "900",
  },
  ctaBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 26,
    borderRadius: 20,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  ctaText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 18,
  },
  newAddressHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  gpsBtn: {
    padding: 6,
    backgroundColor: "#FFEBE6",
    borderRadius: 12,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
})