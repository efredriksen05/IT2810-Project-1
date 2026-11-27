import React from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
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

function mockFetch() {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation((url: string) => {
      if (url.includes("/character")) {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            results: mockCharacters,
          }),
        });
      }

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

    const femaleCheckboxes = screen.getAllByRole("checkbox", {
      name: "Female",
    });

    await user.click(femaleCheckboxes[0]);

    expect(screen.getByText("Summer Smith")).toBeInTheDocument();

    expect(screen.queryByText("Rick Sanchez")).not.toBeInTheDocument();
  });

  it("shows all characters again when the filters are cleared", async () => {
    const user = userEvent.setup();

    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    await user.click(screen.getAllByRole("checkbox", { name: "Female" })[0]);
    expect(screen.queryByText("Rick Sanchez")).not.toBeInTheDocument();

    await user.click(
      screen.getAllByRole("button", { name: "Clear all filters" })[0],
    );

    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Summer Smith")).toBeInTheDocument();
    for (const checkbox of screen.getAllByRole("checkbox", {
      name: "Female",
    })) {
      expect(checkbox).not.toBeChecked();
    }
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

  it.each([
    { scenario: "one of two favorites", favoriteIds: [1, 2] },
    { scenario: "the last favorite", favoriteIds: [1] },
  ])("closes details when removing $scenario", async ({ favoriteIds }) => {
    const user = userEvent.setup();
    mockFetch();

    localStorage.setItem("favoriteCharacterIds", JSON.stringify(favoriteIds));
    sessionStorage.setItem(
      "selectedFilters",
      JSON.stringify({
        favorite: ["my favorites"],
        gender: [],
        species: [],
        status: [],
      }),
    );

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    await user.click(screen.getAllByRole("button", { name: "Details" })[0]);

    const dialog = screen.getByRole("dialog");

    expect(
      within(dialog).getByRole("heading", { name: "Rick Sanchez" }),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", {
        name: "Remove Rick Sanchez from favorites",
      }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByText("Rick Sanchez")).not.toBeInTheDocument();

    if (favoriteIds.includes(2)) {
      expect(screen.getByText("Summer Smith")).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "Details" }));

      const remainingDialog = screen.getByRole("dialog");

      expect(
        within(remainingDialog).getByRole("heading", {
          name: "Summer Smith",
        }),
      ).toBeInTheDocument();

      for (const name of ["Next character", "Previous character"]) {
        await user.click(within(remainingDialog).getByRole("button", { name }));

        expect(
          within(remainingDialog).getByRole("heading", {
            name: "Summer Smith",
          }),
        ).toBeInTheDocument();
      }
    } else {
      expect(screen.queryByText("Summer Smith")).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Details" }),
      ).not.toBeInTheDocument();
    }
  });

  it("keeps details open when removing a favorite without the favorites filter", async () => {
    const user = userEvent.setup();
    mockFetch();

    localStorage.setItem("favoriteCharacterIds", JSON.stringify([1]));

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");

    await user.click(screen.getAllByRole("button", { name: "Details" })[0]);

    const dialog = screen.getByRole("dialog");

    await user.click(
      within(dialog).getByRole("button", {
        name: "Remove Rick Sanchez from favorites",
      }),
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      within(dialog).getByRole("heading", { name: "Rick Sanchez" }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", {
        name: "Add Rick Sanchez to favorites",
      }),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: "Next character" }),
    );

    expect(
      within(dialog).getByRole("heading", { name: "Summer Smith" }),
    ).toBeInTheDocument();
  });
});

// AI was used to write these tests for loading, error and empty states.
describe("CharactersPage request states", () => {
  it("shows a loading message while characters are being fetched", () => {
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise(() => {})));

    renderWithQueryClient(<CharactersPage />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading characters...",
    );
  });

  it("shows an error message and lets the user retry", async () => {
    const user = userEvent.setup();
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValue({
        ok: true,
        json: async () => ({ results: mockCharacters }),
      });
    vi.stubGlobal("fetch", fetchMock);

    renderWithQueryClient(<CharactersPage />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Could not load characters.");
    expect(
      screen.queryByText("No characters match your search or filters."),
    ).not.toBeInTheDocument();

    await user.click(within(alert).getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("shows an empty-result message when no characters match", async () => {
    const user = userEvent.setup();
    mockFetch();

    renderWithQueryClient(<CharactersPage />);

    await screen.findByText("Rick Sanchez");
    await user.type(
      screen.getByRole("searchbox", { name: "Search characters" }),
      "Birdperson",
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "No characters match your search or filters.",
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
