import { useEffect, useState } from "react";

const storageKey = "favoriteCharacterIds";

// AI was used to extract the favorite state and persistence into this hook.
export function useFavorites() {
  const [favoriteCharacterIds, setFavoriteCharacterIds] = useState<number[]>(
    () => {
      const storedFavorites = localStorage.getItem(storageKey);

      if (storedFavorites) {
        try {
          const favorites: unknown = JSON.parse(storedFavorites);
          if (Array.isArray(favorites) && favorites.every(Number.isInteger)) {
            return favorites;
          }
        } catch {
          return [];
        }
      }

      return [];
    },
  );

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(favoriteCharacterIds));
  }, [favoriteCharacterIds]);

  function toggleFavorite(characterId: number) {
    setFavoriteCharacterIds((previousFavorites) =>
      previousFavorites.includes(characterId)
        ? previousFavorites.filter((id) => id !== characterId)
        : [...previousFavorites, characterId],
    );
  }

  return { favoriteCharacterIds, toggleFavorite };
}
