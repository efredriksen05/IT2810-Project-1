import "./CharactersPage.css";

import { useState, useRef } from "react";

import CharacterCardSmall from "../components/CharacterCardSmall";
import CharacterDetailCard from "../components/CharacterDetailCard";
import CharacterFilters from "../components/CharacterFilters";
import Searchbar from "../components/Searchbar";

import { useCharacterFilters } from "../hooks/useCharacterFilters";
import { useCharacters } from "../hooks/useCharacters";
import { useFavorites } from "../hooks/useFavorites";

import type { Character } from "../types/Character";

import { filterCharacters } from "../utils/filterCharacters";

export default function CharactersPage() {
  const charactersSectionRef = useRef<HTMLElement>(null);
  const {
    data: characters = [],
    isPending,
    isError,
    refetch,
  } = useCharacters();
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const { selectedFilters, updateFilter, clearFilters } = useCharacterFilters();
  const { favoriteCharacterIds, toggleFavorite } = useFavorites();

  const filteredCharacters = filterCharacters(
    characters,
    searchQuery,
    selectedFilters,
    favoriteCharacterIds,
  );

  function handleToggleFavorite(characterId: number) {
    const isRemovingFavorite = favoriteCharacterIds.includes(characterId);
    const isFavoritesFilterActive =
      selectedFilters.favorite.includes("my favorites");
    const isDisplayedCharacter = selectedCharacter?.id === characterId;

    toggleFavorite(characterId);

    if (isRemovingFavorite && isFavoritesFilterActive && isDisplayedCharacter) {
      setSelectedCharacter(null);
    }
  }

  // AI was used to create the loading, error and empty-result states.
  function renderCharacterList() {
    if (isPending) {
      return (
        <p className="status-message" role="status">
          Loading characters...
        </p>
      );
    }

    if (isError) {
      return (
        <div className="status-message" role="alert">
          <p>
            Could not load characters. Check your internet connection and try
            again.
          </p>
          <button
            type="button"
            className="retry-button"
            onClick={() => refetch()}
          >
            Try again
          </button>
        </div>
      );
    }

    if (filteredCharacters.length === 0) {
      return (
        <p className="status-message" role="status">
          No characters match your search or filters.
        </p>
      );
    }

    return (
      <div className="character-cards">
        {filteredCharacters.map((character) => (
          <CharacterCardSmall
            key={character.id}
            name={character.name}
            image={character.image}
            isFavorite={favoriteCharacterIds.includes(character.id)}
            onToggleFavorite={() => handleToggleFavorite(character.id)}
            onDetails={() => setSelectedCharacter(character)}
          />
        ))}
      </div>
    );
  }

  function showPreviousCharacter() {
    if (!selectedCharacter) return;

    const currentIndex = filteredCharacters.findIndex(
      (character) => character.id === selectedCharacter.id,
    );

    if (currentIndex === -1) return;

    const previousIndex =
      currentIndex === 0 ? filteredCharacters.length - 1 : currentIndex - 1;

    setSelectedCharacter(filteredCharacters[previousIndex]);
  }

  function showNextCharacter() {
    if (!selectedCharacter) return;

    const currentIndex = filteredCharacters.findIndex(
      (character) => character.id === selectedCharacter.id,
    );

    if (currentIndex === -1) return;

    const nextIndex =
      currentIndex === filteredCharacters.length - 1 ? 0 : currentIndex + 1;

    setSelectedCharacter(filteredCharacters[nextIndex]);
  }

  return (
    <div className="content">
      <section
        ref={charactersSectionRef}
        tabIndex={-1}
        className="search-area"
        aria-label="Characters"
      >
        <Searchbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        {renderCharacterList()}
      </section>
      <CharacterFilters
        selectedFilters={selectedFilters}
        onFilterChange={updateFilter}
        onClearFilters={clearFilters}
      />
      {selectedCharacter && (
        <CharacterDetailCard
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
          onPrevious={showPreviousCharacter}
          onNext={showNextCharacter}
          isFavorite={favoriteCharacterIds.includes(selectedCharacter.id)}
          onToggleFavorite={() => handleToggleFavorite(selectedCharacter.id)}
          fallbackFocusRef={charactersSectionRef}
        />
      )}
    </div>
  );
}
