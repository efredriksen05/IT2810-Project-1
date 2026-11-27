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

// AI was used to extract the filter state and persistence into this hook.
export function useCharacterFilters() {
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>(
    () => {
      const storedFilters = sessionStorage.getItem(storageKey);

      if (storedFilters) {
        try {
          return JSON.parse(storedFilters);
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

  return { selectedFilters, updateFilter };
}
