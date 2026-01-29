"use client"

import { useEffect, useRef } from "react"
import { View, Text, StyleSheet, Animated, Easing, Image } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const COLORS = {
  primary: "#FF6B6B",
  primaryLight: "#FF8A8A",
  accent: "#FFD166",
  accentLight: "#FFE29A",
  bg: "#FFF7F7",
  card: "#FFFFFF",
  textPrimary: "#1F2937",
  textSecondary: "#6B7280",
  shadow: "#D1D5DB",
  badgeBg: "#FF6B6B",
  badgeText: "#FFF",
}

export default function SplashScreen({ navigation, route }) {
  const fade = useRef(new Animated.Value(0)).current
  const scale = useRef(new Animated.Value(0.9)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()

    const timer = setTimeout(() => {
      const targetRoute = route?.params?.targetRoute || "Home"
      if (navigation?.replace) navigation.replace(targetRoute)
      else if (navigation?.navigate) navigation.navigate(targetRoute)
    }, 3200)

    return () => clearTimeout(timer)
  }, [navigation, route])

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.card, { opacity: fade, transform: [{ scale }] }]}>
        <View style={styles.logoCircle}>
          <Icon name="restaurant" size={40} color={COLORS.primary} />
        </View>
        <Text style={styles.brand}>Tasty Rasoiye</Text>
        <Text style={styles.tagline}>Taste. Discover. Love.</Text>

        <View style={styles.infoBox}>
          <Image
            source={require("./Assests/logo.png")}
            style={styles.uniLogo}
            resizeMode="contain"
          />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Student Name:</Text>
            <Text style={styles.infoValue}>Gautam Kumar</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Father's Name:</Text>
            <Text style={styles.infoValue}>Jitendra kumar</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Mother's Name:</Text>
            <Text style={styles.infoValue}>Neelam Kumari</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Roll No:</Text>
            <Text style={styles.infoValue}>2326010031</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Enrollment No:</Text>
            <Text style={styles.infoValue}>UU2326010031</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Course:</Text>
            <Text style={styles.infoValue}>M.Tech (4th Semester)</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Batch:</Text>
            <Text style={styles.infoValue}>Jan 2024 - Feb 2026</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>College:</Text>
            <Text style={styles.infoValue}>Uttaranchal University</Text>
          </View>
        </View>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 25,
    alignItems: "center",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    width: "100%",
    maxWidth: 360,
  },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.accentLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  brand: {
    fontSize: 26,
    fontWeight: "900",
    color: COLORS.textPrimary,
    letterSpacing: 1,
    marginBottom: 6,
  },
  tagline: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 25,
    fontWeight: "600",
  },
  infoBox: {
    backgroundColor: COLORS.bg,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: "100%",
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  uniLogo: {
    width: "100%",
    height: 90,
    marginBottom: 20,
    alignSelf: "center",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
    borderBottomColor: "#E5E7EB",
    borderBottomWidth: 1,
  },
  infoLabel: {
    fontWeight: "700",
    fontSize: 15,
    color: COLORS.primary,
  },
  infoValue: {
    fontWeight: "600",
    fontSize: 15,
    color: COLORS.textPrimary,
    maxWidth: "65%",
    textAlign: "right",
  },
})