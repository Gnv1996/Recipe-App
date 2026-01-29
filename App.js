import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RecipeScreen from "./Src/Product";
import RecipeDetailsScreen from "./Src/RecipeDetailsScreen";

import HomeScreenRecipe from "./Src/HomeScreenRecipe";
import DashboardRecipe from "./Src/DashboardRecipe";
import { CartProvider } from "./Src/component/CartContext";
import OrderScreen from "./Src/OrderScreen";
import PaymentScreen from "./Src/paymentScreen";
import PaymentSuccessScreen from "./Src/payment-success-screen";
import SplashScreen from "./Src/splash-screen";
import LoginScreen from "./Src/Screen/LoginScreen";
import SignupScreen from "./Src/Screen/SignupScreen";
import AddressScreen from "./Src/AddressScreen";
import OrderDetailsScreen from "./Src/OrderHistoryScreen";

import HomePage from "./Src/HomePage";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
       <StatusBar
        backgroundColor="#FF512F" // header color ke match me
        barStyle="light-content"   // white icons
      />
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"  
        screenOptions={{
          headerStyle: { backgroundColor: "#ff6a00" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
           <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{
          headerShown: false,
          title: 'Home',
          headerLeft: () => null,
        }}
      />
      <Stack.Screen
        name="HomeScreenRecipe"
        component={HomeScreenRecipe}
        options={{
          headerShown: false,
          title: 'Home',
          headerLeft: () => null,
        }}
      />
      <Stack.Screen
        name="DashboardRecipe"
        component={DashboardRecipe}
        options={{
          headerShown: false,
          title: 'Home',
          headerLeft: () => null,
        }}
      />
   
      <Stack.Screen
        name="RecipeDetails"
        component={RecipeDetailsScreen}
        options={{
          headerShown: false,
          title: 'Details',
          headerLeft: () => null,
        }}
      />
       <Stack.Screen
        name="Home"
        component={HomePage}
        options={{
          headerShown: false,
          title: 'Details',
          headerLeft: () => null,
        }}
      />

<Stack.Screen
        name="Recipe"
        component={RecipeScreen}
        options={{
          headerShown: false,
          title: 'Details',
          headerLeft: () => null,
        }}
      />
      <Stack.Screen
        name="Order"
        component={OrderScreen}
        options={{
          headerShown: false,
          title: 'Details',
          headerLeft: () => null,
        }}
      />
        <Stack.Screen
        name="Payment"
        component={PaymentScreen}
        options={{
          headerShown: false,
          title: 'Details',
          headerLeft: () => null,
        }}
      />
       <Stack.Screen
        name="PaymentSuccess"
        component={PaymentSuccessScreen}
        options={{
          headerShown: false,
          title: 'Details',
          headerLeft: () => null,
        }}
      />
        <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          headerShown: false,
          title: 'Login',
          headerLeft: () => null,
        }}
      />

<Stack.Screen
        name="Signup"
        component={SignupScreen}
        options={{
          headerShown: false,
          title: 'SignUp',
          headerLeft: () => null,
        }}
      />
      <Stack.Screen
        name="Address"
        component={AddressScreen}
        options={{
          headerShown: false,
          title: 'SignUp',
          headerLeft: () => null,
        }}
      />

<Stack.Screen
        name="History"
        component={OrderDetailsScreen}
        options={{
          headerShown: false,
          title: 'SignUp',
          headerLeft: () => null,
        }}
      />
     
      </Stack.Navigator>
    </NavigationContainer>
    </CartProvider>
  );
}
