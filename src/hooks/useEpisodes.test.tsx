import type { ReactNode } from "react";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, expect, it, vi } from "vitest";

import { useEpisodes } from "./useEpisodes";
import type { Character } from "../types/Character";

// AI was used to create this test file
function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

function createCharacter(episode: string[]): Character {
  return {
    id: 1,
    name: "Rick Sanchez",
    species: "Human",
    status: "Alive",
    gender: "Male",
    origin: { name: "Earth (C-137)", url: "" },
    image: "rick.jpg",
    episode,
  };
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("fetches all episodes for a character in one request", async () => {
  const episodes = [
    { id: 1, name: "Pilot", episode: "S01E01" },
    { id: 2, name: "Lawnmower Dog", episode: "S01E02" },
  ];
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => episodes,
  });
  vi.stubGlobal("fetch", fetchMock);

  const character = createCharacter([
    "https://rickandmortyapi.com/api/episode/1",
    "https://rickandmortyapi.com/api/episode/2",
  ]);
  const { result } = renderHook(() => useEpisodes(character), {
    wrapper: createWrapper(),
  });

  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data).toEqual(episodes);
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock).toHaveBeenCalledWith(
    "https://rickandmortyapi.com/api/episode/1,2",
  );
});

it("returns a list when the API responds with a single episode", async () => {
  const episode = { id: 1, name: "Pilot", episode: "S01E01" };
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => episode }),
  );

  const character = createCharacter([
    "https://rickandmortyapi.com/api/episode/1",
  ]);
  const { result } = renderHook(() => useEpisodes(character), {
    wrapper: createWrapper(),
  });

  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data).toEqual([episode]);
});

it("returns an error when the request fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404 }));

  const character = createCharacter([
    "https://rickandmortyapi.com/api/episode/1",
  ]);
  const { result } = renderHook(() => useEpisodes(character), {
    wrapper: createWrapper(),
  });

  await waitFor(() => expect(result.current.isError).toBe(true));
  expect(result.current.error?.message).toBe("Could not fetch episodes: 404");
});
