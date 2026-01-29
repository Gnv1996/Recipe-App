import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreenRecipe = ({ navigation }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);

  const handleAddToCart = item => {
    // Avoid duplicates
    const exists = cart.find(c => c.id === item.id);
    if (!exists) setCart([...cart, item]);
  };

  useEffect(() => {
    fetch('https://dummyjson.com/recipes')
      .then(res => res.json())
      .then(json => {
        setRecipes(json.recipes);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) {
    return (
      <ActivityIndicator
        style={{ flex: 1, justifyContent: 'center' }}
        size="large"
        color="#FF6347"
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#000" barStyle="light-content" />
      
      <TextInput
        style={styles.search}
        placeholder="Search recipes..."
        value={search}
        onChangeText={setSearch}
        placeholderTextColor="#aaa"
      />

      <FlatList
        data={recipes.filter(r =>
          r.name.toLowerCase().includes(search.toLowerCase()),
        )}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onAddToCart={() => handleAddToCart(item)}
          />
        )}
        contentContainerStyle={{ paddingBottom: cart.length > 0 ? 80 : 0 }}
      />

      {/* Show Order Bar if cart not empty */}
      {cart.length > 0 && (
        <View style={styles.orderBar}>
          <View>
            <Text style={styles.orderText}>{cart.length} item(s) in cart</Text>
            <Text style={styles.subText}>Ready to order?</Text>
          </View>
          <TouchableOpacity
            style={styles.orderButton}
            onPress={() => navigation.navigate('RecipeDetailScreen', { cart })}
          >
            <Text style={styles.buttonText}>Place Order</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', paddingHorizontal: 10 },
  search: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
  },
  orderBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#222',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: '#333',
  },
  orderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subText: {
    color: '#aaa',
    fontSize: 13,
  },
  orderButton: {
    backgroundColor: '#FF6347',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default HomeScreenRecipe;
