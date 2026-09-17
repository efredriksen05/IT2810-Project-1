import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import CharactersPage from "./CharactersPage";

// AI was used to create this test file
const mockCharacters = [
  {
    id: 1,
    name: "Rick Sanchez",
    species: "Human",
    status: "Alive",
    gender: "Male",
    origin: {
      name: "Earth (C-137)",
      url: "",
    },
    image: "rick.jpg",
    episode: ["https://rickandmortyapi.com/api/episode/1"],
  },
  {
    id: 2,
    name: "Summer Smith",
    species: "Human",
    status: "Alive",
    gender: "Female",
    origin: {
      name: "Earth",
      url: "",
    },
    image: "summer.jpg",
    episode: ["https://rickandmortyapi.com/api/episode/2"],
  },
];

// CharacterPage bruker React Query,
// så testen trenger en QueryClientProvider.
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

// Mock fetch for både characters og episodes
function mockFetch() {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation((url: string) => {
      // CharactersPage henter characters
      if (url.includes("/character")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: mockCharacters,
          }),
        });
      }

      // CharacterDetailCard henter episodes
      if (url.includes("/episode")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            id: 1,
            name: "Pilot",
            episode: "S01E01",
          }),
        });
      }

      return Promise.reject(new Error("Unknown URL"));
    }),
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();

  localStorage.clear();
  sessionStorage.clear();
});

describe("CharactersPage", () => {
  it("displays fetched characters", async () => {
    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    expect(await screen.findByText("Rick Sanchez")).toBeInTheDocument();

    expect(screen.getByText("Summer Smith")).toBeInTheDocument();
  });

  it("opens character details", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    const detailsButtons = screen.getAllByRole("button", {
      name: "Details",
    });

    await user.click(detailsButtons[0]);

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Rick Sanchez",
      }),
    ).toBeInTheDocument();
  });

  it("closes character details", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    const detailsButtons = screen.getAllByRole("button", {
      name: "Details",
    });

    await user.click(detailsButtons[0]);

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: "Close character details",
      }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows the next character", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    // Open Rick
    await user.click(
      screen.getAllByRole("button", {
        name: "Details",
      })[0],
    );

    expect(
      screen.getByRole("heading", {
        name: "Rick Sanchez",
      }),
    ).toBeInTheDocument();

    // Go to Summer
    await user.click(
      screen.getByRole("button", {
        name: "Next character",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Summer Smith",
      }),
    ).toBeInTheDocument();
  });

  it("shows the previous character", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    // Open Summer
    await user.click(
      screen.getAllByRole("button", {
        name: "Details",
      })[1],
    );

    expect(
      screen.getByRole("heading", {
        name: "Summer Smith",
      }),
    ).toBeInTheDocument();

    // Go back to Rick
    await user.click(
      screen.getByRole("button", {
        name: "Previous character",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Rick Sanchez",
      }),
    ).toBeInTheDocument();
  });

  it("filters characters based on search", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    const searchInput = screen.getByRole("searchbox");

    await user.type(searchInput, "Rick");

    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();

    expect(screen.queryByText("Summer Smith")).not.toBeInTheDocument();
  });

  it("filters characters by gender", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    await user.click(
      screen.getByRole("checkbox", {
        name: "Female",
      }),
    );

    expect(screen.getByText("Summer Smith")).toBeInTheDocument();

    expect(screen.queryByText("Rick Sanchez")).not.toBeInTheDocument();
  });

  it("adds a character to favorites", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    const favoriteButton = screen.getByRole("button", {
      name: "Add Rick Sanchez to favorites",
    });

    await user.click(favoriteButton);

    expect(
      screen.getByRole("button", {
        name: "Remove Rick Sanchez from favorites",
      }),
    ).toBeInTheDocument();
  });

  it("stores favorites in localStorage", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    await user.click(
      screen.getByRole("button", {
        name: "Add Rick Sanchez to favorites",
      }),
    );

    expect(
      JSON.parse(localStorage.getItem("favoriteCharacterIds") ?? "[]"),
    ).toContain(1);
  });
});
