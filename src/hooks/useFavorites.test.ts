import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { useFavorites } from "./useFavorites";

// AI was used to write these persistence tests.
afterEach(() => {
  cleanup();
  localStorage.clear();
});

it("loads previously saved favorites from localStorage", () => {
  localStorage.setItem("favoriteCharacterIds", JSON.stringify([1, 7]));

  const { result } = renderHook(useFavorites);

  expect(result.current.favoriteCharacterIds).toEqual([1, 7]);
});

it.each(["not-json", "null", "{}", '["7"]'])(
  "falls back to empty favorites for stored value %s",
  (storedValue) => {
    localStorage.setItem("favoriteCharacterIds", storedValue);

    const { result } = renderHook(useFavorites);

    expect(result.current.favoriteCharacterIds).toEqual([]);
  },
);

it("persists adding and removing a favorite", () => {
  const { result } = renderHook(useFavorites);

  act(() => result.current.toggleFavorite(7));
  expect(localStorage.getItem("favoriteCharacterIds")).toBe("[7]");

  act(() => result.current.toggleFavorite(7));
  expect(localStorage.getItem("favoriteCharacterIds")).toBe("[]");
});
