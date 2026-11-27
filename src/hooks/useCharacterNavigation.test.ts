import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useCharacterNavigation } from "./useCharacterNavigation";
import type { Character } from "../types/Character";

// AI was used to create this test file
function createCharacter(id: number, name: string): Character {
  return {
    id,
    name,
    species: "Human",
    status: "Alive",
    gender: "Male",
    origin: { name: "Earth", url: "" },
    image: `${id}.jpg`,
    episode: [],
  };
}

const rick = createCharacter(1, "Rick Sanchez");
const morty = createCharacter(2, "Morty Smith");
const summer = createCharacter(3, "Summer Smith");

afterEach(() => {
  cleanup();
});

describe("useCharacterNavigation", () => {
  it("starts without a selected character", () => {
    const { result } = renderHook(() =>
      useCharacterNavigation([rick, morty, summer]),
    );

    expect(result.current.selectedCharacter).toBeNull();
  });

  it("opens and closes a character", () => {
    const { result } = renderHook(() =>
      useCharacterNavigation([rick, morty, summer]),
    );

    act(() => result.current.openCharacter(morty));
    expect(result.current.selectedCharacter).toBe(morty);

    act(() => result.current.closeCharacter());
    expect(result.current.selectedCharacter).toBeNull();
  });

  it("moves to the next and previous character", () => {
    const { result } = renderHook(() =>
      useCharacterNavigation([rick, morty, summer]),
    );

    act(() => result.current.openCharacter(rick));
    act(() => result.current.showNextCharacter());
    expect(result.current.selectedCharacter).toBe(morty);

    act(() => result.current.showPreviousCharacter());
    act(() => result.current.showPreviousCharacter());
    expect(result.current.selectedCharacter).toBe(summer);
  });

  it("does nothing when navigating without a selected character", () => {
    const { result } = renderHook(() =>
      useCharacterNavigation([rick, morty, summer]),
    );

    act(() => result.current.showNextCharacter());

    expect(result.current.selectedCharacter).toBeNull();
  });

  it("navigates in the updated list when the characters change", () => {
    const { result, rerender } = renderHook(
      ({ characters }) => useCharacterNavigation(characters),
      { initialProps: { characters: [rick, morty, summer] } },
    );

    act(() => result.current.openCharacter(rick));
    rerender({ characters: [rick, summer] });
    act(() => result.current.showNextCharacter());

    expect(result.current.selectedCharacter).toBe(summer);
  });

  it("keeps the selected character when it is no longer in the list", () => {
    const { result, rerender } = renderHook(
      ({ characters }) => useCharacterNavigation(characters),
      { initialProps: { characters: [rick, morty, summer] } },
    );

    act(() => result.current.openCharacter(rick));
    rerender({ characters: [morty, summer] });
    act(() => result.current.showNextCharacter());

    expect(result.current.selectedCharacter).toBe(rick);
  });
});
