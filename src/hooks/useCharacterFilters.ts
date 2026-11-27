import { useEffect, useState } from "react";

import type {
  FilterCategory,
  SelectedFilters,
} from "../utils/filterCharacters";

const storageKey = "selectedFilters";

const defaultFilters: SelectedFilters = {
  favorite: [],
  gender: [],
  species: [],
  status: [],
};

function isSelectedFilters(value: unknown): value is SelectedFilters {
  if (typeof value !== "object" || value === null) return false;

  const filters = value as Record<string, unknown>;
  return Object.keys(defaultFilters).every((category) => {
    const selections = filters[category];
    return (
      Array.isArray(selections) &&
      selections.every((selection) => typeof selection === "string")
    );
  });
}

// AI was used to extract the filter state and persistence into this hook.
export function useCharacterFilters() {
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>(
    () => {
      const storedFilters = sessionStorage.getItem(storageKey);

      if (storedFilters) {
        try {
          const filters: unknown = JSON.parse(storedFilters);
          return isSelectedFilters(filters) ? filters : defaultFilters;
        } catch {
          return defaultFilters;
        }
      }

      return defaultFilters;
    },
  );

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify(selectedFilters));
  }, [selectedFilters]);

  function updateFilter(
    category: FilterCategory,
    value: string,
    checked: boolean,
  ) {
    setSelectedFilters((previousFilters) => ({
      ...previousFilters,
      [category]: checked
        ? [...previousFilters[category], value]
        : previousFilters[category].filter(
            (selectedValue) => selectedValue !== value,
          ),
    }));
  }

  function clearFilters() {
    setSelectedFilters(defaultFilters);
  }

  return { selectedFilters, updateFilter, clearFilters };
}
