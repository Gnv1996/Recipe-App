import React,{useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Dimensions,Modal
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function FoodAppUI() {
  const naviagtion=useNavigation()
  const [showAuthModal, setShowAuthModal] = useState(false);
const navigation = useNavigation();



  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header section */}
      <View style={styles.headerRow}>
        <View style={styles.location}>
          <Ionicons name="navigate" size={20} color="#ff6700" />
          <Text style={styles.locationText}>Office </Text>
          <MaterialIcons name="keyboard-arrow-down" size={20} color="#000" />
        </View>
        <Text style={styles.addressText}>
          Sadar Hospital  Campus Gumla,  Se...
        </Text>
        <View style={styles.headerRight}>
          <View style={styles.oneBadge}>
            <Text style={styles.oneText}>one</Text>
          </View>
          <TouchableOpacity
  style={styles.profileIcon}
  onPress={() => setShowAuthModal(true)}
>
  <FontAwesome5 name="user-alt" size={20} color="#fff" />
</TouchableOpacity>

        </View>
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={{ paddingHorizontal: 10 }}
      >
        <TouchableOpacity style={[styles.categoryItem, styles.categoryActive]}>
          <Image
            source={{
              uri: 'https://img.icons8.com/emoji/96/000000/hamburger-emoji.png',
            }}
            style={styles.categoryIcon}
            resizeMode="contain"
          />
          <Text style={[styles.categoryText, { color: '#fff' }]}>FOOD</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryItem}>
          <View style={styles.instamartBadge}>
            <Text style={styles.instamartBadgeText}>4 mins</Text>
          </View>
          <Image
            source={{
              uri: 'https://cdn.dummyjson.com/recipe-images/5.webp',
            }}
            style={styles.categoryIcon}
            resizeMode="contain"
          />
          <Text style={styles.categoryText}>INSTAMART</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryItem}>
          <Image
            source={{
              uri: 'https://cdn.dummyjson.com/recipe-images/6.webp',
            }}
            style={styles.categoryIcon}
            resizeMode="contain"
          />
          <Text style={styles.categoryText}>DINEOUT</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryItem}>
          <MaterialIcons name="mic" size={30} color="#777" />
          <Text style={styles.categoryText}>SCENE</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={24} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for 'Biryani'"
          placeholderTextColor="#999"
        />
        <TouchableOpacity>
          <Ionicons name="mic" size={24} color="#ff6700" />
        </TouchableOpacity>
      </View>

      {/* SLUURRPPP text block */}
      <View style={styles.sluurrpppContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.sluurrpppLight}>SLUURRPPP</Text>
          <Text style={styles.sluurrpppBold}>SLUURRPPP</Text>
          <Text style={styles.sluurrpppLight}>SLUURRPPP</Text>
          <TouchableOpacity style={styles.orderNowButton} onPress={()=>naviagtion.navigate('Recipe')}>
            <Text style={styles.orderNowText}>ORDER NOW</Text>
          </TouchableOpacity>
        </View>
        <Image
 source={require('./Assests/maggie.png')}
          style={styles.ramenImage}
          resizeMode="contain"
        />
      </View>

      {/* Offers row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.offersRow}
        contentContainerStyle={{ paddingHorizontal: 10 }}
      >
        <View style={styles.offerBox}>
          <Text style={styles.offerTitle}>Flat ₹200 OFF</Text>
          <Text style={styles.offerSubtitle}>NON-VEG FEAST</Text>
          <View style={styles.offerArrow}>
            <Ionicons name="chevron-forward" size={20} color="#000" />
          </View>
        </View>
        <View style={styles.offerBox}>
          <Text style={styles.offerTitle}>Food In 10 Mins</Text>
          <Image
            source={{
              uri: 'https://cdn.dummyjson.com/recipe-images/4.webp',
            }}
            style={{ width: 30, height: 30, marginTop: 5 }}
            resizeMode="contain"
          />
          <Text style={styles.offerSubtitle}>10 mins</Text>
          <View style={styles.offerArrow}>
            <Ionicons name="chevron-forward" size={20} color="#000" />
          </View>
        </View>
        <View style={styles.offerBox}>
          <Text style={styles.offerTitle}>Order Big Bites</Text>
          <Image
            source={{
              uri: 'https://cdn.dummyjson.com/recipe-images/13.webp',
            }}
            style={{ width: 40, height: 40, marginTop: 5 }}
            resizeMode="contain"
          />
          <View style={styles.offerArrow}>
            <Ionicons name="chevron-forward" size={20} color="#000" />
          </View>
        </View>
      </ScrollView>

      <Modal
  visible={showAuthModal}
  transparent
  animationType="slide"
  onRequestClose={() => setShowAuthModal(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalBox}>
      <Text style={styles.modalTitle}>Welcome!</Text>
      <Text style={styles.modalSubtitle}>Please login or signup to continue</Text>

      <TouchableOpacity
        style={styles.authButton}
        onPress={() => {
          setShowAuthModal(false);
          navigation.navigate('Login');
        }}
      >
        <Text style={styles.authButtonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.authButton, { backgroundColor: '#6d1440' }]}
        onPress={() => {
          setShowAuthModal(false);
          navigation.navigate('Signup');
        }}
      >
        <Text style={styles.authButtonText}>Signup</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setShowAuthModal(false)}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

      {/* Bolt Banner */}
      <View style={styles.boltBanner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.boltTitle}>
            <Text style={{ fontWeight: 'bold', color: '#ff6700' }}>Bolt⚡</Text> | Lunch in 10 mins
          </Text>
          <Text style={styles.boltSubtitle}>
            Fresh, hot & crisp{'\n'}delights for you.
          </Text>
          <TouchableOpacity style={styles.orderNowButtonBolt} onPress={()=>naviagtion.navigate('Recipe')}>
            <Text style={styles.orderNowText}>ORDER NOW</Text>
          </TouchableOpacity>
        </View>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png', // reuse ramen bowl image for example
          }}
          style={styles.boltImage}
          resizeMode="contain"
        />
      </View>

      {/* Pagination dots */}
      <View style={styles.paginationDots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      {/* 99 Store Section */}
      <View style={styles.storeSection}>
        <View style={styles.storeHeader}>
          <Text style={styles.storeTitle}>99 store</Text>
          <TouchableOpacity onPress={()=>naviagtion.navigate('Recipe')}>
            <Text style={styles.seeAll}>See All &gt;</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.storeSubtitle}>Meals at ₹99 + Free Delivery</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 10 }}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        >
          {/* Example food items */}
          <View style={styles.foodItem}>
            <Image
              source={{
                uri: 'https://cdn.dummyjson.com/recipe-images/28.webp',
              }}
              style={styles.foodImage}
            />
          </View>
          <View style={styles.foodItem}>
            <Image
              source={{
                uri: 'https://cdn.dummyjson.com/recipe-images/6.webp',
              }}
              style={styles.foodImage}
            />
          </View>
          <View style={styles.foodItem}>
            <Image
              source={{
                uri: 'https://cdn.dummyjson.com/recipe-images/9.webp',
              }}
              style={styles.foodImage}
            />
          </View>
          <View style={styles.foodItem}>
            <Image
              source={{
                uri: 'https://cdn.dummyjson.com/recipe-images/7.webp',
              }}
              style={styles.foodImage}
            />
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe9d4',
  },
  headerRow: {
    paddingTop: 40,
    paddingHorizontal: 15,
    paddingBottom: 10,
    backgroundColor: '#ffe9d4',
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontWeight: '700',
    fontSize: 22,
    color: '#000',
  },
  addressText: {
    fontSize: 14,
    color: '#555',
    marginTop: 3,
    maxWidth: '75%',
  },
  headerRight: {
    position: 'absolute',
    right: 15,
    top: 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  oneBadge: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 15,
  },
  oneText: {
    color: '#ff3b2f',
    fontWeight: '700',
    fontSize: 18,
  },
  profileIcon: {
    backgroundColor: '#444',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesContainer: {
    marginTop: 15,
    height: 100,
  },
  categoryItem: {
    backgroundColor: '#fff',
    width: 82,
    height: 82,
    borderRadius: 20,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  categoryActive: {
    backgroundColor: '#ff6700',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    marginBottom: 6,
  },
  categoryText: {
    fontWeight: '700',
    fontSize: 13,
    color: '#555',
  },
  instamartBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    zIndex: 2,
  },
  instamartBadgeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 11,
  },
  searchContainer: {
    marginTop: 15,
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 45,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#222',
  },
  sluurrpppContainer: {
    backgroundColor: '#fff1df',
    marginHorizontal: 15,
    marginTop: 20,
    borderRadius: 20,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  sluurrpppLight: {
    color: '#f6d4a0',
    fontWeight: '800',
    fontSize: 26,
    letterSpacing: 3,
  },
  sluurrpppBold: {
    color: '#ffba00',
    fontWeight: '900',
    fontSize: 28,
    letterSpacing: 6,
    marginVertical: -5,
  },
  orderNowButton: {
    backgroundColor: '#ff6700',
    marginTop: 12,
    paddingVertical: 7,
    paddingHorizontal: 25,
    borderRadius: 18,
    alignSelf: 'flex-start',
  },
  orderNowText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  ramenImage: {
    width: 130,
    height: 110,
    marginLeft: 10,
  },
  offersRow: {
    marginTop: 20,
    height: 110,
  },
  offerBox: {
    width: 140,
    height: 100,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 15,
    padding: 12,
    justifyContent: 'space-between',
  },
  offerTitle: {
    fontWeight: '700',
    fontSize: 14,
    color: '#000',
  },
  offerSubtitle: {
    fontWeight: '900',
    fontSize: 16,
    color: '#ff6700',
  },
  offerArrow: {
    position: 'absolute',
    right: 10,
    bottom: 10,
  },
  boltBanner: {
    backgroundColor: '#6d1440',
    marginHorizontal: 15,
    marginTop: 25,
    borderRadius: 20,
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
  },
  boltTitle: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 6,
  },
  boltSubtitle: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 22,
  },
  orderNowButtonBolt: {
    backgroundColor: '#ff6700',
    paddingVertical: 8,
    paddingHorizontal: 30,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  boltImage: {
    width: 110,
    height: 110,
    marginLeft: 15,
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
  dotActive: {
    backgroundColor: '#ff6700',
  },
  storeSection: {
    marginTop: 25,
    backgroundColor: '#d9e9ff',
    borderRadius: 20,
    paddingVertical: 15,
  },
  storeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  storeTitle: {
    fontWeight: '900',
    fontSize: 22,
    color: '#1c3d72',
  },
  seeAll: {
    fontWeight: '600',
    fontSize: 14,
    color: '#1c3d72',
  },
  storeSubtitle: {
    paddingHorizontal: 15,
    fontWeight: '600',
    fontSize: 16,
    color: '#222',
    marginTop: 4,
  },
  foodItem: {
    width: 140,
    height: 140,
    borderRadius: 15,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: '#fff',
  },
  foodImage: {
    width: '100%',
    height: '100%',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ff6700',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  authButton: {
    backgroundColor: '#ff6700',
    paddingVertical: 10,
    borderRadius: 25,
    width: '80%',
    alignItems: 'center',
    marginVertical: 8,
  },
  authButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  cancelText: {
    marginTop: 10,
    color: '#555',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  
});