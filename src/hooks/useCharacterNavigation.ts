import { useState } from "react";

import type { Character } from "../types/Character";
import {
  getAdjacentCharacter,
  type NavigationDirection,
} from "../utils/getAdjacentCharacter";

// AI was used to assist with extracting the navigation into this hook.
// Keeps track of the character shown in the detail card and lets the user
// move between the characters in the given list.
export function useCharacterNavigation(characters: Character[]) {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );

  function showAdjacentCharacter(direction: NavigationDirection) {
    if (!selectedCharacter) return;

    const adjacentCharacter = getAdjacentCharacter(
      characters,
      selectedCharacter,
      direction,
    );

    if (adjacentCharacter) {
      setSelectedCharacter(adjacentCharacter);
    }
  }

  return {
    selectedCharacter,
    openCharacter: (character: Character) => setSelectedCharacter(character),
    closeCharacter: () => setSelectedCharacter(null),
    showPreviousCharacter: () => showAdjacentCharacter("previous"),
    showNextCharacter: () => showAdjacentCharacter("next"),
  };
}
