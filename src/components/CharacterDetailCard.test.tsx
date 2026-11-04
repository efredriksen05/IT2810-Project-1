import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";

import CharacterDetailCard from "./CharacterDetailCard";
import type { Character } from "../types/Character";

const mockCharacter: Character = {
  id: 1,
  name: "Rick Sanchez",
  species: "Human",
  status: "Alive",
  gender: "Male",
  origin: {
    name: "Earth (C-137)",
    url: "https://rickandmortyapi.com/api/location/1",
  },
  image: "rick.jpg",
  episode: [
    "https://rickandmortyapi.com/api/episode/1",
    "https://rickandmortyapi.com/api/episode/2",
  ],
};

function renderWithQueryClient(ui: React.ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
}

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          name: "Pilot",
          episode: "S01E01",
        },
        {
          id: 2,
          name: "Lawnmower Dog",
          episode: "S01E02",
        },
      ],
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("CharacterDetailCard", () => {
  it("displays the character name", () => {
    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("heading", {
        name: "Rick Sanchez",
      }),
    ).toBeInTheDocument();
  });

  it("displays the character image", () => {
    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    const image = screen.getByAltText("Rick Sanchez");
    expect(image).toHaveAttribute("src", "rick.jpg");
  });

  it("displays the character speice", () => {
    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(screen.getByText("Human")).toBeInTheDocument();
  });

  it("displays the character status", () => {
    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(screen.getByText(/Alive/)).toBeInTheDocument();
  });

  it("displays the character's origin", () => {
    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(screen.getByText("Earth (C-137)")).toBeInTheDocument();
  });

  it("displays the character episodes", async () => {
    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(await screen.findByText("S01E01 - Pilot")).toBeInTheDocument();

    expect(
      await screen.findByText("S01E02 - Lawnmower Dog"),
    ).toBeInTheDocument();
  });

  it("calls onNext when next character button is clicked", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();

    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={onNext}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Next character",
      }),
    );

    expect(onNext).toHaveBeenCalledOnce();
  });

  it("calls onPrevious when previous character button is clicked", async () => {
    const user = userEvent.setup();
    const onPrevious = vi.fn();

    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={vi.fn()}
        onPrevious={onPrevious}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Previous character",
      }),
    );

    expect(onPrevious).toHaveBeenCalledOnce();
  });

  it("closes the detail card when 'esc' is pressed", () => {
    const onClose = vi.fn();
    renderWithQueryClient(
      <CharacterDetailCard
        character={mockCharacter}
        onClose={onClose}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );
    fireEvent.keyDown(window, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
