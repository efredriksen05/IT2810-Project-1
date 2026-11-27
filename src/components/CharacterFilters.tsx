import "./CharacterFilters.css";

import type {
  FilterCategory,
  SelectedFilters,
} from "../utils/filterCharacters";

type CharacterFiltersProps = {
  selectedFilters: SelectedFilters;
  onFilterChange: (
    category: FilterCategory,
    value: string,
    checked: boolean,
  ) => void;
  onClearFilters: () => void;
};

const filters: { title: string; key: FilterCategory; options: string[] }[] = [
  { title: "Favorites", key: "favorite", options: ["My favorites"] },
  { title: "Gender", key: "gender", options: ["Female", "Male", "Unknown"] },
  { title: "Species", key: "species", options: ["Human", "Alien", "Unknown"] },
  { title: "Status", key: "status", options: ["Alive", "Dead", "Unknown"] },
];

export default function CharacterFilters({
  selectedFilters,
  onFilterChange,
  onClearFilters,
}: CharacterFiltersProps) {
  const hasSelectedFilters = Object.values(selectedFilters).some(
    (selections) => selections.length > 0,
  );

  // Changed with help from AI as it needed fitting for dropdown.
  function renderFilterOptions() {
    return (
      <>
        {filters.map((filter) => (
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
                    onFilterChange(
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
        ))}
        <button
          type="button"
          className="clear-filters-button"
          onClick={onClearFilters}
          disabled={!hasSelectedFilters}
        >
          Clear all filters
        </button>
      </>
    );
  }

  // The options are rendered twice: as a dropdown on small screens and as a
  // sidebar on larger screens. CSS hides the one that is not in use.
  return (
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
  );
}
