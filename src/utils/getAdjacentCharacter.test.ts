import { describe, expect, it } from "vitest";

import { getAdjacentCharacter } from "./getAdjacentCharacter";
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
const characters = [rick, morty, summer];

describe("getAdjacentCharacter", () => {
  it("returns the next character", () => {
    expect(getAdjacentCharacter(characters, rick, "next")).toBe(morty);
  });

  it("returns the previous character", () => {
    expect(getAdjacentCharacter(characters, summer, "previous")).toBe(morty);
  });

  it("wraps around to the first character after the last one", () => {
    expect(getAdjacentCharacter(characters, summer, "next")).toBe(rick);
  });

  it("wraps around to the last character before the first one", () => {
    expect(getAdjacentCharacter(characters, rick, "previous")).toBe(summer);
  });

  it("returns the same character when it is the only one in the list", () => {
    expect(getAdjacentCharacter([rick], rick, "next")).toBe(rick);
    expect(getAdjacentCharacter([rick], rick, "previous")).toBe(rick);
  });

  it("returns null when the character is not in the list", () => {
    expect(getAdjacentCharacter([morty, summer], rick, "next")).toBeNull();
  });
});
