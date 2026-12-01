
import React, { createContext, useState } from 'react';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (destination) => {
    setFavorites((current) => {
      if (current.some((item) => item.id === destination.id)) {
        return current;
      }

      return [...current, destination];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
