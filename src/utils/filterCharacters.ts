import type { Character } from "../types/Character";

export type FilterCategory = "favorite" | "gender" | "species" | "status";
export type SelectedFilters = Record<FilterCategory, string[]>;

export function filterCharacters(
  // Takes in all characters, the value in the search field and the chosen filters
  characters: Character[],
  searchQuery: string,
  selectedFilters: SelectedFilters,
  favoriteCharacterIds: number[],
): Character[] {
  return characters.filter((character) => {
    //Checks whether each character's name matches with the search and if the character's gender, specie or status is checked off in the filter
    const matchesSearch = character.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesFavorite =
      selectedFilters.favorite.length === 0 ||
      favoriteCharacterIds.includes(character.id);

    const matchesGender =
      selectedFilters.gender.length === 0 ||
      selectedFilters.gender.includes(character.gender.toLowerCase());

    const matchesSpecies =
      selectedFilters.species.length === 0 ||
      selectedFilters.species.includes(character.species.toLowerCase());

    const matchesStatus =
      selectedFilters.status.length === 0 ||
      selectedFilters.status.includes(character.status.toLowerCase());
    //Returns the result of the checks mentioned above
    return (
      matchesSearch &&
      matchesFavorite &&
      matchesGender &&
      matchesSpecies &&
      matchesStatus
    );
  });
}
