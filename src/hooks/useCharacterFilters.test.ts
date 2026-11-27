import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { useCharacterFilters } from "./useCharacterFilters";

// AI was used to write these persistence tests.
afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

it("loads previously saved filters from sessionStorage", () => {
  const savedFilters = {
    favorite: ["my favorites"],
    gender: [],
    species: ["human"],
    status: [],
  };
  sessionStorage.setItem("selectedFilters", JSON.stringify(savedFilters));

  const { result } = renderHook(useCharacterFilters);

  expect(result.current.selectedFilters).toEqual(savedFilters);
});

it.each([
  "not-json",
  "null",
  "{}",
  '{"favorite":"yes","gender":[],"species":[],"status":[]}',
  '{"favorite":[],"gender":[],"species":[],"status":[1]}',
])("falls back to default filters for stored value %s", (storedValue) => {
  sessionStorage.setItem("selectedFilters", storedValue);

  const { result } = renderHook(useCharacterFilters);

  expect(result.current.selectedFilters).toEqual({
    favorite: [],
    gender: [],
    species: [],
    status: [],
  });
});

it("persists selecting and clearing a filter", () => {
  const { result } = renderHook(useCharacterFilters);

  act(() => result.current.updateFilter("status", "alive", true));
  expect(sessionStorage.getItem("selectedFilters")).toBe(
    JSON.stringify({
      favorite: [],
      gender: [],
      species: [],
      status: ["alive"],
    }),
  );

  act(() => result.current.updateFilter("status", "alive", false));
  expect(sessionStorage.getItem("selectedFilters")).toBe(
    JSON.stringify({ favorite: [], gender: [], species: [], status: [] }),
  );
});

it("clears all selected filters and saves the cleared state", () => {
  const { result } = renderHook(useCharacterFilters);

  act(() => result.current.updateFilter("gender", "female", true));
  act(() => result.current.updateFilter("species", "human", true));
  act(() => result.current.clearFilters());

  expect(result.current.selectedFilters).toEqual({
    favorite: [],
    gender: [],
    species: [],
    status: [],
  });
  expect(sessionStorage.getItem("selectedFilters")).toBe(
    JSON.stringify({ favorite: [], gender: [], species: [], status: [] }),
  );
});
