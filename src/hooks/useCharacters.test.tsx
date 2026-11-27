import type { ReactNode } from "react";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, expect, it, vi } from "vitest";

import { useCharacters } from "./useCharacters";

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

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("fetches the first page of characters from the API", async () => {
  const characters = [{ id: 1, name: "Rick Sanchez" }];
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ results: characters }),
  });
  vi.stubGlobal("fetch", fetchMock);

  const { result } = renderHook(useCharacters, { wrapper: createWrapper() });

  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data).toEqual(characters);
  expect(fetchMock).toHaveBeenCalledWith(
    "https://rickandmortyapi.com/api/character",
  );
});

it("returns an error when the request fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));

  const { result } = renderHook(useCharacters, { wrapper: createWrapper() });

  await waitFor(() => expect(result.current.isError).toBe(true));
  expect(result.current.error?.message).toBe("Could not fetch characters: 500");
});
