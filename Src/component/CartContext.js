import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      label: "Home Address",
      details: "Sadar Hospital , Campus Gumla, India",
    },
  ]);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const addAddress = (newAddress) => {
    const id = addresses.length + 1;
    const addressObj = { id, ...newAddress };
    setAddresses([...addresses, addressObj]);
    setSelectedAddressId(id); // auto select new address
  };

  const selectAddress = (id) => setSelectedAddressId(id);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart,addresses,
      selectedAddressId,
      addAddress,
      selectAddress }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
