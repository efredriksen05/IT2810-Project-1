import { QueryClient } from "@tanstack/react-query";

// AI was used to configure the query client defaults.
// The characters and episodes from the API do not change while the app is
// open, so the data never becomes stale. This prevents TanStack Query from
// fetching the same data again when the window regains focus or a component
// mounts again.
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: Infinity,
      },
    },
  });
}
