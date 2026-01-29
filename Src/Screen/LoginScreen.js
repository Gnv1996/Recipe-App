"use client"

import { useMemo, useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Platform } from "react-native"
import { useNavigation } from "@react-navigation/native"
import AntDesign from "react-native-vector-icons/AntDesign"


const COLORS = {
  // 5-color system
  background: "#F7F8FA",
  card: "#FFFFFF",
  primary: "#ff6700", // blue
  accent: "#F59E0B", // amber
  border: "#E2E8F0", // light gray
  text: "#0F172A", // near-black
}

export default function LoginScreen({
  onLogin, // async (email, password) => void
  onNavigateToSignup, // () => void
  onForgotPassword, // () => void
}) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const navigation=useNavigation()

  const canSubmit = useMemo(() => !!email && !!password && !loading, [email, password, loading])

  async function handleSubmit() {
    setError("")
    if (!email || !password) {
      setError("Please enter your email and password.")
      return
    }
    try {
      setLoading(true)
      if (onLogin) {
        await onLogin(email, password)
      } else {
        // Simulate success
        await new Promise((r) => setTimeout(r, 900))
      }
    } catch (e) {
      setError("Invalid credentials. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      {/* Brand/Header */}
      <View style={styles.headerWrap}>
        <View style={styles.brandPill}>
          <Text style={styles.brandPillText}>Welcome back</Text>
        </View>
        <Text style={styles.title}>Sign in to continue</Text>
        <Text style={styles.subtitle}>Access your saved recipes and continue your journey.</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        {/* Email */}
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="rgba(15,23,42,0.4)"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              returnKeyType="next"
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.field}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Password</Text>
            <TouchableOpacity
              accessibilityRole="button"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onPress={() => setShowPassword((s) => !s)}
            >
              <Text style={styles.link}>{showPassword ? "Hide" : "Show"}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="rgba(15,23,42,0.4)"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>
        </View>

        {!!error && (
          <View style={styles.errorWrap}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Actions */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={!canSubmit}
          style={[styles.primaryBtn, !canSubmit && styles.primaryBtnDisabled]}
          accessibilityRole="button"
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryBtnText}>Sign In</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={onForgotPassword} accessibilityRole="button" style={styles.inlineLinkBtn}>
          <Text style={styles.link}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.divider} />
        </View>

        {/* Social (placeholders, no deps) */}
        <View style={styles.row}>
  <TouchableOpacity style={[styles.socialBtn, styles.shadowSm]}>
    <AntDesign name="google" size={18} color="#EA4335" style={{ marginRight: 8 }} />
    <Text style={styles.socialText}>Continue with Google</Text>
  </TouchableOpacity>

  <TouchableOpacity style={[styles.socialBtn, styles.shadowSm]}>
    <AntDesign name="apple1" size={18} color="#000000" style={{ marginRight: 8 }} />
    <Text style={styles.socialText}>Continue with Apple</Text>
  </TouchableOpacity>
</View>

      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>New here?</Text>
        <TouchableOpacity  onPress={() => navigation.navigate("Signup")} accessibilityRole="button">
          <Text style={[styles.link, { marginLeft: 6 }]}>Create an account</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: 48,
  },
  headerWrap: {
    marginBottom: 18,
  },
  brandPill: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 10,
  },
  brandPillText: {
    color: "#111827",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  title: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  subtitle: {
    color: "rgba(15,23,42,0.65)",
    marginTop: 6,
    lineHeight: 20,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 8,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 12,
      },
      android: {
        elevation: 3,
      },
      default: {
        // web
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 12,
      },
    }),
  },

  // Fields
  field: { marginBottom: 14 },
  label: {
    color: COLORS.text,
    marginBottom: 6,
    fontWeight: "600",
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  inputWrap: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: "#FFF",
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: COLORS.text,
  },

  // Errors
  errorWrap: {
    paddingVertical: 6,
  },
  errorText: {
    color: COLORS.accent,
    fontWeight: "600",
  },

  // Buttons
  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  primaryBtnDisabled: {
    backgroundColor: "rgba(255, 103, 0, 0.5)", // faded orange (#ff6700 with 50% opacity)
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  inlineLinkBtn: { alignSelf: "center", paddingVertical: 12 },

  // Social
  row: { flexDirection: "row", gap: 10, marginTop: 4 },
  socialBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FFF",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  socialText: { color: COLORS.text, fontWeight: "600" },

  // Links/Divider/Footer
  link: {
    color: COLORS.primary,
    fontWeight: "700",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    marginHorizontal: 10,
    color: "rgba(15,23,42,0.6)",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 18,
  },
  footerText: {
    color: "rgba(15,23,42,0.75)",
  },

  // Shadows
  shadowSm: Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOpacity: 0.05,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 8,
    },
    android: {
      elevation: 2,
    },
    default: {
      shadowColor: "#000",
      shadowOpacity: 0.05,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 8,
    },
    socialBtn: {
        flex: 1,
        flexDirection: "row", // 🔹 Align icon + text
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: "#FFF",
        paddingVertical: 12,
        borderRadius: 10,
      },
      
  }),
})
