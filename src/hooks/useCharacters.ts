import { useQuery } from "@tanstack/react-query";

import { fetchCharacters } from "../api/rickAndMorty";

export function useCharacters() {
  return useQuery({
    queryKey: ["characters"],
    queryFn: fetchCharacters,
  });
}
