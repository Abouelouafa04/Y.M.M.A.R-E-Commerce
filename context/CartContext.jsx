import React, { createContext, useContext, useState, useEffect } from 'React';

/**
 * @typedef {Object} CartContextType
 * @property {Array} cartItems
 * @property {Function} addToCart
 * @property {Function} removeFromCart
 * @property {number} cartCount
 * @property {number} cartTotal
 */

const CartContext = createContext(undefined);

/**
 * CartProvider component
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @returns {React.ReactElement}
 */
export const CartProvider = ({ children }) => {
  // Initialize from local storage if available, or empty array
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('mmya_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });

  // Persist to local storage whenever cart changes
  useEffect(() => {
    localStorage.setItem('mmya_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => {
      // Remove only the first instance of the item if duplicates exist (simple logic)
      const index = prev.findIndex(item => item.id === id);
      if (index > -1) {
        const newCart = [...prev];
        newCart.splice(index, 1);
        return newCart;
      }
      return prev;
    });
  };

  const cartTotal = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      cartCount: cartItems.length,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

/**
 * Hook to use the Cart context
 * @returns {CartContextType}
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
