
import React, { createContext, useState } from 'react';

export const FavoriteContext = createContext();

export function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (destination) => {
    setFavorites(prev => {
      const exists = prev.some(item => item.id === destination.id);

      return exists
        ? prev.filter(item => item.id !== destination.id)
        : [...prev, destination];
    });
  };

  const isFavorite = (id) =>
    favorites.some(item => item.id === id);

  return (
    <FavoriteContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}
