import "./CharactersPage.css";

import { useState, useRef } from "react";

import CharacterCardSmall from "../components/CharacterCardSmall";
import CharacterDetailCard from "../components/CharacterDetailCard";
import CharacterFilters from "../components/CharacterFilters";
import Searchbar from "../components/Searchbar";

import { useCharacterFilters } from "../hooks/useCharacterFilters";
import { useCharacterNavigation } from "../hooks/useCharacterNavigation";
import { useCharacters } from "../hooks/useCharacters";
import { useFavorites } from "../hooks/useFavorites";

import { filterCharacters } from "../utils/filterCharacters";

export default function CharactersPage() {
  const charactersSectionRef = useRef<HTMLElement>(null);
  const {
    data: characters = [],
    isPending,
    isError,
    refetch,
  } = useCharacters();
  const [searchQuery, setSearchQuery] = useState("");
  const { selectedFilters, updateFilter, clearFilters } = useCharacterFilters();
  const { favoriteCharacterIds, toggleFavorite } = useFavorites();

  const filteredCharacters = filterCharacters(
    characters,
    searchQuery,
    selectedFilters,
    favoriteCharacterIds,
  );
  const {
    selectedCharacter,
    openCharacter,
    closeCharacter,
    showPreviousCharacter,
    showNextCharacter,
  } = useCharacterNavigation(filteredCharacters);

  function handleToggleFavorite(characterId: number) {
    const isRemovingFavorite = favoriteCharacterIds.includes(characterId);
    const isFavoritesFilterActive =
      selectedFilters.favorite.includes("my favorites");
    const isDisplayedCharacter = selectedCharacter?.id === characterId;

    toggleFavorite(characterId);

    if (isRemovingFavorite && isFavoritesFilterActive && isDisplayedCharacter) {
      closeCharacter();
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
            onDetails={() => openCharacter(character)}
          />
        ))}
      </div>
    );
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
          onClose={closeCharacter}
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
