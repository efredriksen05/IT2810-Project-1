import type { Character } from "../types/Character";

export type NavigationDirection = "previous" | "next";

// AI was used to assist with creating this function.
// Finds the character before or after the current one. The navigation wraps
// around, so "next" on the last character returns the first one.
export function getAdjacentCharacter(
  characters: Character[],
  currentCharacter: Character,
  direction: NavigationDirection,
): Character | null {
  const currentIndex = characters.findIndex(
    (character) => character.id === currentCharacter.id,
  );

  if (currentIndex === -1) return null;

  const step = direction === "next" ? 1 : -1;
  const adjacentIndex =
    (currentIndex + step + characters.length) % characters.length;

  return characters[adjacentIndex];
}
