import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * @typedef {Object} FavoritesContextType
 * @property {Array} favoriteItems
 * @property {Function} addToFavorites
 * @property {Function} removeFromFavorites
 * @property {Function} isFavorite
 * @property {Function} toggleFavorite
 * @property {number} favoritesCount
 */

const FavoritesContext = createContext(undefined);

/**
 * FavoritesProvider component
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @returns {React.ReactElement}
 */
export const FavoritesProvider = ({ children }) => {
  // Initialize from local storage if available, or empty array
  const [favoriteItems, setFavoriteItems] = useState(() => {
    try {
      const saved = localStorage.getItem('mmya_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });

  // Persist to local storage whenever favorites change
  useEffect(() => {
    localStorage.setItem('mmya_favorites', JSON.stringify(favoriteItems));
  }, [favoriteItems]);

  const addToFavorites = (product) => {
    setFavoriteItems((prev) => {
      if (prev.some(item => item.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFromFavorites = (id) => {
    setFavoriteItems((prev) => prev.filter((item) => item.id !== id));
  };

  const isFavorite = (id) => {
    return favoriteItems.some((item) => item.id === id);
  };

  const toggleFavorite = (product) => {
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };

  return (
    <FavoritesContext.Provider value={{ 
      favoriteItems, 
      addToFavorites, 
      removeFromFavorites, 
      isFavorite, 
      toggleFavorite,
      favoritesCount: favoriteItems.length 
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

/**
 * Hook to use the Favorites context
 * @returns {FavoritesContextType}
 */
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
