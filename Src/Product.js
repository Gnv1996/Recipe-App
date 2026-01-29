"use client"

import React, { useEffect, useMemo, useState } from "react"
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from "react-native"
import { useNavigation } from "@react-navigation/native";
import Loader from "./component/Loader";


// Color palette
const COLORS = {
  background: "#FFFFFF",
  surface: "#FAFAFA",
  border: "#E6E6E6",
  text: "#1A1A1A",
  subtext: "#666666",
  muted: "#9CA3AF",
  primary: "#FF5722",
  primaryDark: "#E64A19",
  successBg: "#E9F8EC",
  successText: "#1E8E3E",
  chipBg: "#F4F4F5",
}

// Icons
const HeartIcon = ({ filled }) => (
  <View
    style={{
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: "rgba(255,255,255,0.95)",
      justifyContent: "center",
      alignItems: "center",
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: "#E5E7EB",
    }}
  >
    <Text style={{ color: "#ff3b30", fontWeight: filled ? "900" : "700" }}>
      {filled ? "❤" : "♡"}
    </Text>
  </View>
)

const ThreeDotsIcon = () => (
  <View style={{ flexDirection: "row", width: 18, justifyContent: "space-between" }}>
    <View style={styles.dot} />
    <View style={styles.dot} />
    <View style={styles.dot} />
  </View>
)

const OneLogo = () => (
  <View
    style={{
      backgroundColor: COLORS.primary,
      borderRadius: 6,
      paddingHorizontal: 8,
      paddingVertical: 2,
      marginLeft: 8,
    }}
  >
    <Text style={{ color: "white", fontWeight: "800", fontSize: 10, letterSpacing: 0.3 }}>
      one
    </Text>
  </View>
)

// Chip Component
function Chip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? COLORS.primary : COLORS.chipBg,
          borderColor: active ? COLORS.primary : COLORS.border,
        },
      ]}
    >
      <Text style={[styles.chipText, { color: active ? "#fff" : COLORS.text }]}>{label}</Text>
    </TouchableOpacity>
  )
}

// Tag component
function Tag({ text }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagText}>{text}</Text>
    </View>
  )
}

// Skeleton loader
function SkeletonCard() {
  return (
    <View style={styles.card}>
      <View style={[styles.cardLeft, { backgroundColor: "#F1F1F3" }]} />
      <View style={styles.cardRight}>
        <View style={[styles.skelLine, { width: "70%" }]} />
        <View style={[styles.skelLine, { width: "45%", marginTop: 8 }]} />
        <View style={[styles.skelLine, { width: "35%", marginTop: 8 }]} />
        <View style={{ flexDirection: "row", marginTop: 10, gap: 8 }}>
          <View style={[styles.skelPill, { width: 60 }]} />
          <View style={[styles.skelPill, { width: 50 }]} />
          <View style={[styles.skelPill, { width: 40 }]} />
        </View>
      </View>
    </View>
  )
}

// Recipe card
function RecipeCard({ item, isFavorite, onToggleFavorite, onPress }) {
    const totalMins = (item.prepTimeMinutes || 0) + (item.cookTimeMinutes || 0);

  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.card}  onPress={() => onPress(item)} >
      {/* Left */}
      <View style={styles.cardLeft}>
        <Image
          source={
            item?.image
              ? { uri: item.image }
              : { uri: "https://picsum.photos/160/160?food" }
          }
          style={styles.image}
        />
        <View style={styles.imageOverlay} />
        <View style={styles.priceBadge}>
          <Text style={styles.priceBadgeText}>CAL {item.caloriesPerServing ?? "—"}</Text>
          <Text style={styles.subBadgeText}>SERVES {item.servings ?? "—"}</Text>
        </View>
        <TouchableOpacity
          onPress={() => onToggleFavorite(item.id)}
          style={styles.favoriteIcon}
        >
          <HeartIcon filled={isFavorite} />
        </TouchableOpacity>
      </View>

      {/* Right */}
      <View style={styles.cardRight}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text numberOfLines={1} style={styles.title}>
            {item.name}
          </Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity style={{ padding: 6 }}>
            <ThreeDotsIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.ratingRow}>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingBadgeText}>
              ★ {item.rating ? item.rating.toFixed(1) : "—"}
            </Text>
          </View>
          <Text style={styles.ratingCount}>({item.reviewCount ?? 0})</Text>
          <Text style={styles.dotSeparator}>•</Text>
          <Text style={styles.timeText}>{totalMins || "—"} mins</Text>
        </View>

        {item.cuisine ? <Text style={styles.cuisineText}>{item.cuisine}</Text> : null}
        <Text style={styles.locationText}>
          {item.difficulty ?? "—"} · {item.mealType?.[0] ?? "—"}
        </Text>

        <View style={styles.deliveryRow}>
          <Text style={[styles.deliveryText, { color: COLORS.primary, fontWeight: "700" }]}>
            {item.tags?.slice(0, 1).join(", ") || "POPULAR"}
          </Text>
          <OneLogo />
          <Text style={styles.benefitsText}>CURATED</Text>
        </View>

        {item.tags?.length ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            {item.tags.slice(0, 3).map((t) => (
              <Tag key={t} text={t} />
            ))}
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  )
}

// Main Screen
export default function FoodListScreen() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState("")
  const [filters, setFilters] = useState({
    "Low Cal": false,
    "Quick Meals": false,
    "High Rating": false,
  })
  const [favorites, setFavorites] = useState(new Set())
  const navigation = useNavigation();


  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setError(null)
        const res = await fetch("https://dummyjson.com/recipes")
        const json = await res.json()
        setRecipes(json.recipes || [])
      } catch (err) {
        setError("Could not load recipes.")
        console.error("Error fetching recipes:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchRecipes()
  }, [])

  const toggleFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const filteredRecipes = useMemo(() => {
    let data = recipes

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      data = data.filter(
        (r) =>
          r.name?.toLowerCase().includes(q) ||
          r.cuisine?.toLowerCase().includes(q) ||
          r.tags?.some((t) => t.toLowerCase().includes(q))
      )
    }

    if (filters["Low Cal"]) {
      data = data.filter((r) => (r.caloriesPerServing ?? 9999) <= 400)
    }

    if (filters["Quick Meals"]) {
      data = data.filter(
        (r) => (r.prepTimeMinutes || 0) + (r.cookTimeMinutes || 0) <= 30
      )
    }

    if (filters["High Rating"]) {
      data = data.filter((r) => (r.rating ?? 0) >= 4.5)
    }

    return data
  }, [recipes, query, filters])

  const ListHeader = (
    <View>
      {/* Search */}
      <View style={styles.searchBar}>
        <TextInput
          placeholder="Search recipes, cuisines, tags..."
          placeholderTextColor={COLORS.muted}
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        style={{ marginTop: 6 }}
      >
        <Chip
          label="Low Cal"
          active={filters["Low Cal"]}
          onPress={() => toggleFilter("Low Cal")}
        />
        <Chip
          label="Quick Meals"
          active={filters["Quick Meals"]}
          onPress={() => toggleFilter("Quick Meals")}
        />
        <Chip
          label="High Rating"
          active={filters["High Rating"]}
          onPress={() => toggleFilter("High Rating")}
        />
      </ScrollView>

      <View style={styles.divider} />
    </View>
  )

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
         {loading && <Loader />}
      {loading ? (
        <FlatList
          ListHeaderComponent={ListHeader}
          data={Array.from({ length: 6 })}
          keyExtractor={(_, i) => `skeleton-${i}`}
          renderItem={() => <SkeletonCard />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : error ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
          <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: "600" }}>
            Something went wrong
          </Text>
          <Text style={{ color: COLORS.subtext, marginTop: 6, textAlign: "center" }}>
            {error}
          </Text>
          <ActivityIndicator size="small" color={COLORS.primary} style={{ marginTop: 12 }} />
        </View>
      ) : (
        <FlatList
          data={filteredRecipes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <RecipeCard
              item={item}
              isFavorite={favorites.has(item.id)}
              onToggleFavorite={toggleFavorite}
              onPress={(recipe) => navigation.navigate("RecipeDetails", { recipe })}
            />
          )}
          ListHeaderComponent={ListHeader}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <View style={{ padding: 32, alignItems: "center" }}>
              <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: "600" }}>
                No recipes found
              </Text>
              <Text style={{ color: COLORS.subtext, marginTop: 6, textAlign: "center" }}>
                Try adjusting your search or filters.
              </Text>
            </View>
          }
        />
      )}
    </View>
  )
}

// ---- STYLES ----
const styles = StyleSheet.create({
  searchBar: {
    marginTop: 12,
    paddingHorizontal: 16,
  },
  searchInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
  },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
  },
  chipText: { fontSize: 13, fontWeight: "600" },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: 12,
    marginBottom: 8,
    marginHorizontal: 16,
    borderRadius: 1,
  },
  card: {
    flexDirection: "row",
    padding: 12,
    marginHorizontal: 12,
    marginVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 14,
    // elevation: 3,
    // shadowColor: "#000",
    // shadowOpacity: 0.08,
    // shadowRadius: 8,
    // shadowOffset: { width: 0, height: 3 },
  },
  cardLeft: {
    position: "relative",
    width: 110,
    height: 110,
    borderRadius: 12,
    overflow: "hidden",
    marginRight: 14,
    backgroundColor: COLORS.surface,
  },
  image: { width: "100%", height: "100%" },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.08)",
  },
  priceBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  priceBadgeText: { color: "#fff", fontWeight: "800", fontSize: 12, letterSpacing: 0.2 },
  subBadgeText: { color: "#E5E7EB", fontSize: 10, marginTop: 2, textAlign: "right" },
  favoriteIcon: { position: "absolute", top: 8, right: 8 },
  cardRight: { flex: 1, justifyContent: "center" },
  title: { fontWeight: "800", fontSize: 16, color: COLORS.text },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  ratingBadge: {
    backgroundColor: COLORS.successBg,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  ratingBadgeText: { color: COLORS.successText, fontSize: 12, fontWeight: "700" },
  ratingCount: { fontSize: 12, color: COLORS.subtext, marginLeft: 6 },
  dotSeparator: { marginHorizontal: 6, fontSize: 14, color: COLORS.muted },
  timeText: { fontSize: 12, color: COLORS.subtext },
  cuisineText: { fontSize: 13, color: COLORS.text, marginTop: 6, fontWeight: "600" },
  locationText: { fontSize: 13, color: COLORS.subtext, marginTop: 2 },
  deliveryRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  deliveryText: { fontSize: 12 },
  benefitsText: {
    color: COLORS.primary,
    fontWeight: "800",
    fontSize: 11,
    marginLeft: 6,
    letterSpacing: 0.3,
  },
  tag: {
    backgroundColor: COLORS.chipBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: { color: COLORS.subtext, fontSize: 11, fontWeight: "600" },
  skelLine: {
    height: 12,
    backgroundColor: "#F1F1F3",
    borderRadius: 6,
  },
  skelPill: {
    height: 20,
    backgroundColor: "#F1F1F3",
    borderRadius: 999,
  },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: COLORS.muted },
})
