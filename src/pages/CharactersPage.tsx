import "./CharactersPage.css";

import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";

import CharacterCardSmall from "../components/CharacterCardSmall";
import CharacterDetailCard from "../components/CharacterDetailCard";
import Searchbar from "../components/Searchbar";

import { useCharacterFilters } from "../hooks/useCharacterFilters";
import { useFavorites } from "../hooks/useFavorites";

import type { Character } from "../types/Character";

import {
  filterCharacters,
  type FilterCategory,
} from "../utils/filterCharacters";

const filters: { title: string; key: FilterCategory; options: string[] }[] = [
  { title: "Favorites", key: "favorite", options: ["My favorites"] },
  { title: "Gender", key: "gender", options: ["Female", "Male", "Unknown"] },
  { title: "Species", key: "species", options: ["Human", "Alien", "Unknown"] },
  { title: "Status", key: "status", options: ["Alive", "Dead", "Unknown"] },
];

// AI was used to create the fetchCharacters function
async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch("https://rickandmortyapi.com/api/character");

  if (!response.ok) {
    throw new Error(`Could not fetch characters: ${response.status}`);
  }

  const data = await response.json();
  return data.results;
}

export default function CharactersPage() {
  const charactersSectionRef = useRef<HTMLElement>(null);
  const {
    data: characters = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["characters"],
    queryFn: fetchCharacters,
  });
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const { selectedFilters, updateFilter } = useCharacterFilters();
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

  // Changed with help from AI as it needed fitting for dropdown.
  function renderFilterOptions() {
    return filters.map((filter) => (
      <fieldset key={filter.title} className="filter-group">
        <legend>{filter.title}</legend>
        {filter.options.map((option) => (
          <label key={option} className="checkbox-option">
            <input
              type="checkbox"
              name={filter.key}
              value={option.toLowerCase()}
              checked={selectedFilters[filter.key].includes(
                option.toLowerCase(),
              )}
              onChange={(event) =>
                updateFilter(
                  filter.key,
                  event.target.value,
                  event.target.checked,
                )
              }
            />{" "}
            {option}
          </label>
        ))}
      </fieldset>
    ));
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
      <aside className="filter-area" aria-label="Character filters">
        <details className="filter-dropdown">
          <summary>
            Filters
            <span className="filter-dropdown-icon" aria-hidden="true" />
          </summary>
          <div className="filter-options">{renderFilterOptions()}</div>
        </details>
        <div className="filter-sidebar">{renderFilterOptions()}</div>
      </aside>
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
