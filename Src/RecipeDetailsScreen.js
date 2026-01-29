import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useCart } from "./component/CartContext";

const COLORS = {
  background: "#FFF",
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  primary: "#ff6700",
  primaryLight: "#ff8c33",
  border: "#E5E7EB",
  badgeBg: "rgba(255,103,0,0.15)",
  shadowColor: "#000",
  white: "#fff",
  green: "#22c55e",
  red: "#ef4444",
};

export default function RecipeDetailsScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { recipe } = route.params;
  const { addToCart } = useCart();

  const totalTime = (recipe?.prepTimeMinutes || 0) + (recipe?.cookTimeMinutes || 0);
  const recipePrices = {};
  for (let i = 1; i <= 30; i++) recipePrices[i] = 240 + i * 10;
  const price = recipePrices[recipe?.id] || 0;

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: recipe?.image || "https://picsum.photos/800/600?food" }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.topActions}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.iconButton}
              activeOpacity={0.7}
            >
              <Icon name="chevron-left" size={28} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Icon name="favorite-border" size={26} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          <View style={styles.priceBadge}>
            <Text style={styles.priceBadgeText}>ITEMS AT ₹{price}</Text>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.title}>{recipe?.name}</Text>

          <View style={styles.ratingRow}>
            <View style={styles.ratingBadge}>
              <Icon name="star" size={16} color={COLORS.white} />
              <Text style={styles.ratingText}>
                {recipe?.rating?.toFixed(1) || "—"} ({recipe?.ratingCount || 0})
              </Text>
            </View>
            <Text style={styles.dotSeparator}>•</Text>
            <Text style={styles.timeText}>{totalTime} mins</Text>
          </View>

          <Text style={styles.subInfo}>
            {recipe?.cuisine || "—"} · {recipe?.difficulty || "—"} ·{" "}
            {recipe?.mealType?.join(", ") || "—"}
          </Text>

          {!!recipe?.tags?.length && (
            <View style={styles.tagsRow}>
              {recipe.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.cardSection}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            {recipe?.ingredients?.map((ing, idx) => (
              <Text key={idx} style={styles.listItem}>
                • {ing}
              </Text>
            ))}
          </View>

          <View style={styles.cardSection}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            {recipe?.instructions?.map((step, idx) => (
              <Text key={idx} style={styles.listItem}>
                {idx + 1}. {step}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.ctaBar}>
        <TouchableOpacity
          style={styles.addToCartBtn}
          activeOpacity={0.8}
          onPress={() => {
            addToCart({
              id: recipe.id,
              name: recipe.name,
              price,
              image: recipe.image,
              servings: recipe.servings,
            });
            navigation.navigate("Order");
          }}
        >
          <Text style={styles.addToCartText}>Add to Cart - ₹{price}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  imageContainer: {
    position: "relative",
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
  },
  image: {
    width: "100%",
    height: 280,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    height: 120,
    width: "100%",
    backgroundColor: "rgba(17,24,39,0.25)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topActions: {
    position: "absolute",
    top: 20,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconButton: {
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 10,
    borderRadius: 999,
    elevation: 3,
    shadowColor: COLORS.shadowColor,
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
  },
  priceBadge: {
    position: "absolute",
    bottom: 16,
    left: 16,
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    elevation: 6,
    shadowColor: COLORS.shadowColor,
    shadowOpacity: 0.25,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  priceBadgeText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 14,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  ratingText: {
    color: COLORS.white,
    fontWeight: "700",
    marginLeft: 6,
    fontSize: 14,
  },
  dotSeparator: {
    marginHorizontal: 8,
    fontSize: 20,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  timeText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },
  subInfo: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    backgroundColor: COLORS.badgeBg,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 13,
  },
  cardSection: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadowColor,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  listItem: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: 8,
  },
  ctaBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.background,
    shadowColor: COLORS.shadowColor,
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -5 },
    elevation: 10,
  },
  addToCartBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOpacity: 0.6,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  addToCartText: {
    color: COLORS.white,
    fontWeight: "900",
    fontSize: 18,
  },
});