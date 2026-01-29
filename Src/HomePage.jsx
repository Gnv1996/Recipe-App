import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Easing,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const categories = [
  { name: 'Thali', icon: 'restaurant' },
  { name: 'Pizza', icon: 'local-pizza' },
  { name: 'Burger', icon: 'fastfood' },
  { name: 'Dessert', icon: 'icecream' },
  { name: 'Drinks', icon: 'local-drink' },
  { name: 'Salad', icon: 'emoji-food-beverage' },
];

const COLORS = {
  accent: "#FFD166",
  text: "#fff",
  red: "#FF3B30",
  green: "#4CD964",
  grayDark: "#333",
  grayLight: "#999",
  badgeBg: "rgba(255,255,255,0.85)",
  badgeText: "#222",
};

const HomePage = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const gradientAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const [selected, setSelected] = useState('Thali');

  const popular = [
    {
      id: "1",
      uri: "https://cdn.dummyjson.com/recipe-images/1.webp",
      title: "Goila Butter Chicken",
      rating: 4.2,
      reviews: 525,
      time: "40-45 mins",
      cuisines: "Biryani, Kebabs, Desserts",
      location: "Mayur Vihar",
      distance: "4.1 km",
      price: 79,
      freeDelivery: true,
      discount: null,
      gourmet: true,
    },
    {
      id: "2",
      uri: "https://cdn.dummyjson.com/recipe-images/2.webp",
      title: "HRX by EatFit",
      rating: 4.4,
      reviews: 482,
      time: "25-30 mins",
      cuisines: "Healthy Food, Salads, Burgers",
      location: "D-45 Gate No-2 Block D",
      distance: "2.7 km",
      price: 139,
      freeDelivery: true,
      discount: null,
      gourmet: false,
    },
    {
      id: "3",
      uri: "https://cdn.dummyjson.com/recipe-images/3.webp",
      title: "Kaka food point",
      rating: 3.9,
      reviews: 4700,
      time: "20-25 mins",
      cuisines: "North Indian, Biryani, Hyderabad",
      location: "Sector 16",
      distance: "2.4 km",
      price: 59,
      freeDelivery: false,
      discount: "EXTRA 10% OFF",
      gourmet: false,
    },
    {
      id: "4",
      uri: "https://cdn.dummyjson.com/recipe-images/4.webp",
      title: "Ambersar By Enoki",
      rating: 4.5,
      reviews: 425,
      time: "25-30 mins",
      cuisines: "North Indian, Mughlai, Biryani",
      location: "Sector 18",
      distance: "0.7 km",
      price: 197,
      freeDelivery: false,
      discount: "EXTRA 10% OFF",
      gourmet: true,
    },
  ];

  // --- Auto scroll ref and logic ---
  const scrollRef = useRef();
  const scrollX = useRef(0);
  const contentWidth = useRef(0);

  useEffect(() => {
    // Basic animations
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 1000, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(gradientAnim, { toValue: 1, duration: 4000, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
        Animated.timing(gradientAnim, { toValue: 0, duration: 4000, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
      ]),
    ).start();

    Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -15, duration: 2000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 2000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    ).start();

    // --- Auto-scroll interval ---
    const interval = setInterval(() => {
      if (scrollRef.current && contentWidth.current > width) {
        scrollX.current += 1; // scroll speed
        if (scrollX.current > contentWidth.current) scrollX.current = 0;
        scrollRef.current.scrollTo({ x: scrollX.current, animated: false });
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, []);

  const bgColor1 = gradientAnim.interpolate({ inputRange: [0, 1], outputRange: ['#FF512F', '#DD2476'] });
  const bgColor2 = gradientAnim.interpolate({ inputRange: [0, 1], outputRange: ['#F09819', '#FF512F'] });

  const formatReviews = (num) => (num > 999 ? (num / 1000).toFixed(1) + 'K+' : num.toString());

  return (
    <Animated.View style={{ flex: 1 }}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: bgColor1 }]} />
      <LinearGradient colors={['transparent', 'transparent']} style={styles.container}>
        <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
          <Animated.View style={[styles.headerContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <Text style={styles.welcome}>Welcome to</Text>
            <Text style={styles.appName}>FoodieSpot 🍴</Text>
            <Text style={styles.tagline}>Taste. Discover. Love.</Text>
          </Animated.View>

          {/* Categories */}
          <Animated.View style={[styles.categoryContainer, { transform: [{ scale: scaleAnim }] }]}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 10 }}>
              {categories.map((cat, index) => {
                const isActive = selected === cat.name;
                return (
                  <TouchableOpacity key={index} onPress={() => setSelected(cat.name)} activeOpacity={0.8}>
                    <LinearGradient
                      colors={isActive ? ['#FF6A00', '#FFB347'] : ['#fff', '#fff']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={[styles.categoryCard, isActive && styles.categoryCardActive]}
                    >
                      <Icon name={cat.icon} size={28} color={isActive ? "#fff" : "#FF6A00"} />
                      <Text style={[styles.categoryText, { color: isActive ? '#fff' : '#111' }]}>{cat.name}</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </Animated.View>

          <Animated.Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png' }}
            style={[styles.floatingImage, { transform: [{ translateY: floatAnim }] }]}
          />

          {/* Popular Picks - Auto Scroll */}
          <View style={{ marginTop: 40 }}>
            <Text style={styles.sectionTitle}>Popular Picks 🍲</Text>
            <ScrollView
              ref={scrollRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              scrollEnabled={false} // disables manual scroll
              contentContainerStyle={{ paddingHorizontal: 10 }}
              onContentSizeChange={(w) => (contentWidth.current = w)}
            >
              {popular.map((item) => (
                <View key={item.id} style={styles.card}>
                  <View>
                    <Image source={{ uri: item.uri }} style={styles.cardImage} />
                    <View style={styles.priceTag}>
                      <Text style={styles.priceText}>ITEMS AT ₹{item.price}</Text>
                    </View>
                    <TouchableOpacity style={styles.favIcon} activeOpacity={0.8}>
                      <Icon name="favorite-border" size={22} color="#fff" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.cardContent}>
                    {item.gourmet && <Text style={styles.gourmetTag}>gourmet</Text>}
                    <Text style={styles.cardTitle}>{item.title}</Text>

                    <View style={styles.ratingRow}>
                      <Icon name="star" size={16} color={COLORS.accent} />
                      <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
                      <Text style={styles.reviewCount}>({formatReviews(item.reviews)})</Text>
                      <Text style={styles.dotSeparator}>•</Text>
                      <Icon name="schedule" size={16} color={COLORS.accent} />
                      <Text style={styles.ratingText}>{item.time}</Text>
                    </View>

                    <Text style={styles.cuisineText} numberOfLines={1}>{item.cuisines}</Text>
                    <Text style={styles.locationText}>{item.location} • {item.distance}</Text>

                    <View style={styles.badgeRow}>
                      {item.freeDelivery && (
                        <View style={styles.deliveryBadge}>
                          <Text style={styles.deliveryText}>FREE DELIVERY</Text>
                        </View>
                      )}
                      {item.discount && (
                        <View style={styles.discountBadge}>
                          <Text style={styles.discountText}>{item.discount}</Text>
                          <Text style={styles.benefitText}>AND FREE DELIVERY</Text>
                        </View>
                      )}
                      <View style={styles.oneBadge}>
                        <Text style={styles.oneText}>one</Text>
                        <Text style={styles.benefitText}>BENEFITS</Text>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          <Animated.View style={{ transform: [{ scale: pulseAnim }], marginTop: 40 }}>
            <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('DashboardRecipe')}>
              <LinearGradient colors={['#FF512F', '#DD2476']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.exploreBtn}>
                <Text style={styles.exploreText}>Explore Recipes 🍴</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </Animated.View>
  );
};

// --- Styles remain the same ---
const styles = StyleSheet.create({
  container: { flex: 1 },
  headerContainer: { alignItems: 'center', marginTop: 80 },
  welcome: { fontSize: 22, color: '#fff', opacity: 0.9, textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2 },
  appName: { fontSize: 40, color: '#fff', fontWeight: 'bold', marginTop: 6, textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 4 },
  tagline: { color: '#ffe6e6', marginTop: 5, fontSize: 16 },
  floatingImage: { position: 'absolute', width: 80, height: 80, top: 50, left: 50, opacity: 0.9 },
  categoryContainer: { marginTop: 30 },
  categoryCard: { alignItems: 'center', padding: 15, marginHorizontal: 8, borderRadius: 20, width: 100, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 5, shadowOffset: { width: 0, height: 3 }, elevation: 4, backgroundColor: '#fff' },
  categoryCardActive: { shadowOpacity: 0.35, shadowRadius: 8 },
  categoryText: { marginTop: 8, fontSize: 14, fontWeight: '600' },
  sectionTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginLeft: 20, marginBottom: 15 },
  card: { width: width * 0.75, borderRadius: 16, marginHorizontal: 10, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 8, overflow: 'hidden' },
  cardImage: { width: "100%", height: 150 },
  priceTag: { position: 'absolute', bottom: 8, left: 8, backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  priceText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  favIcon: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.35)', padding: 6, borderRadius: 20 },
  cardContent: { paddingHorizontal: 12, paddingVertical: 10 },
  gourmetTag: { color: '#FF6A00', fontWeight: '700', fontStyle: 'italic', fontSize: 14, marginBottom: 4, textTransform: 'lowercase' },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.grayDark, marginBottom: 6 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  ratingText: { color: COLORS.accent, fontWeight: '700', marginLeft: 4, fontSize: 14 },
  reviewCount: { marginLeft: 6, color: COLORS.grayLight, fontSize: 12 },
  dotSeparator: { marginHorizontal: 6, color: COLORS.grayLight, fontSize: 14 },
  cuisineText: { fontSize: 14, color: COLORS.grayLight, marginBottom: 2 },
  locationText: { fontSize: 13, color: COLORS.grayLight, marginBottom: 8 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  deliveryBadge: { backgroundColor: '#FF3B30', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 },
  deliveryText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  discountBadge: { backgroundColor: '#FF3B30', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 6, flexDirection: 'column' },
  discountText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  benefitText: { color: '#fff', fontWeight: '600', fontSize: 10 },
  oneBadge: { backgroundColor: '#FF7000', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20, marginLeft: 6 },
  oneText: { color: '#fff', fontWeight: '900', fontSize: 14, textTransform: 'lowercase' },
  exploreBtn: { padding: 15, borderRadius: 30, marginHorizontal: 60, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 5 }, elevation: 10 },
  exploreText: { fontSize: 18, fontWeight: '700', color: '#fff' },
});

export default HomePage;
