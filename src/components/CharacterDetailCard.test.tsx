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

  // AI was used to write these tests for loading and error states.
  it("shows a loading message while episodes are being fetched", () => {
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise(() => {})));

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

    expect(screen.getByRole("status")).toHaveTextContent("Loading episodes...");
  });

  it("shows an error message for episodes and lets the user retry", async () => {
    const user = userEvent.setup();
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValue({
        ok: true,
        json: async () => [{ id: 1, name: "Pilot", episode: "S01E01" }],
      });
    vi.stubGlobal("fetch", fetchMock);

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

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Could not load episodes.",
    );

    await user.click(screen.getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("S01E01 - Pilot")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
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

  it("keeps Tab and Shift+Tab focus inside the dialog", async () => {
    const user = userEvent.setup();

    renderWithQueryClient(
      <>
        <button>Background control</button>
        <CharacterDetailCard
          character={mockCharacter}
          onClose={vi.fn()}
          onPrevious={vi.fn()}
          onNext={vi.fn()}
          isFavorite={false}
          onToggleFavorite={vi.fn()}
        />
      </>,
    );

    const previousButton = screen.getByRole("button", {
      name: "Previous character",
    });
    const nextButton = screen.getByRole("button", {
      name: "Next character",
    });

    nextButton.focus();
    await user.tab();
    expect(previousButton).toHaveFocus();

    await user.tab({ shift: true });
    expect(nextButton).toHaveFocus();
  });

  it("focuses the close button when the dialog opens", () => {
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
      screen.getByRole("button", {
        name: "Close character details",
      }),
    ).toHaveFocus();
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

  it("returns focus to the triggering control when closed", async () => {
    const user = userEvent.setup();

    function TestPage() {
      const [isOpen, setIsOpen] = React.useState(false);

      return (
        <>
          <button onClick={() => setIsOpen(true)}>
            Open character details
          </button>
          {isOpen && (
            <CharacterDetailCard
              character={mockCharacter}
              onClose={() => setIsOpen(false)}
              onPrevious={vi.fn()}
              onNext={vi.fn()}
              isFavorite={false}
              onToggleFavorite={vi.fn()}
            />
          )}
        </>
      );
    }

    renderWithQueryClient(<TestPage />);

    const trigger = screen.getByRole("button", {
      name: "Open character details",
    });

    await user.click(trigger);

    expect(
      screen.getByRole("button", {
        name: "Close character details",
      }),
    ).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("focuses the fallback when the triggering control is removed", async () => {
    const user = userEvent.setup();

    function TestPage() {
      const [isOpen, setIsOpen] = React.useState(false);
      const [showTrigger, setShowTrigger] = React.useState(true);
      const fallbackRef = React.useRef<HTMLElement>(null);

      return (
        <>
          <section ref={fallbackRef} tabIndex={-1} aria-label="Characters">
            {showTrigger && (
              <button onClick={() => setIsOpen(true)}>
                Open character details
              </button>
            )}
          </section>

          {isOpen && (
            <CharacterDetailCard
              character={mockCharacter}
              onClose={() => setIsOpen(false)}
              onPrevious={vi.fn()}
              onNext={vi.fn()}
              isFavorite={true}
              onToggleFavorite={() => setShowTrigger(false)}
              fallbackFocusRef={fallbackRef}
            />
          )}
        </>
      );
    }

    renderWithQueryClient(<TestPage />);

    await user.click(
      screen.getByRole("button", {
        name: "Open character details",
      }),
    );

    await user.click(
      screen.getByRole("button", {
        name: "Remove Rick Sanchez from favorites",
      }),
    );

    expect(
      screen.queryByRole("button", {
        name: "Open character details",
      }),
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: "Close character details",
      }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Characters" })).toHaveFocus();
  });

  // AI was used to write these accessibility tests.
  it("only exposes the character image to assistive technology", () => {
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

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAccessibleName("Rick Sanchez");
  });

  it("hides the unknown gender symbol from screen readers", () => {
    renderWithQueryClient(
      <CharacterDetailCard
        character={{ ...mockCharacter, gender: "unknown" }}
        onClose={vi.fn()}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        isFavorite={false}
        onToggleFavorite={vi.fn()}
      />,
    );

    expect(screen.getByText("⚪")).toHaveAttribute("aria-hidden", "true");
  });
});
