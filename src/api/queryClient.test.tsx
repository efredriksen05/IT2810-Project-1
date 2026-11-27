import { act, cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { QueryClientProvider, focusManager } from "@tanstack/react-query";
import { afterEach, expect, it, vi } from "vitest";

import CharactersPage from "../pages/CharactersPage";
import { createQueryClient } from "./queryClient";

// AI was used to create this test file
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  focusManager.setFocused(undefined);
});

it("does not fetch characters again when the window regains focus", async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      results: [
        {
          id: 1,
          name: "Rick Sanchez",
          species: "Human",
          status: "Alive",
          gender: "Male",
          origin: { name: "Earth (C-137)", url: "" },
          image: "rick.jpg",
          episode: ["https://rickandmortyapi.com/api/episode/1"],
        },
      ],
    }),
  });
  vi.stubGlobal("fetch", fetchMock);

  render(
    <QueryClientProvider client={createQueryClient()}>
      <CharactersPage />
    </QueryClientProvider>,
  );

  expect(await screen.findByText("Rick Sanchez")).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);

  // A refetch would start asynchronously, so wait before checking the calls
  await act(async () => {
    focusManager.setFocused(false);
    focusManager.setFocused(true);
    await new Promise((resolve) => setTimeout(resolve, 50));
  });

  expect(fetchMock).toHaveBeenCalledTimes(1);
});
