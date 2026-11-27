import { useQuery } from "@tanstack/react-query";

import { fetchEpisodes } from "../api/rickAndMorty";
import type { Character } from "../types/Character";

export function useEpisodes(character: Character) {
  return useQuery({
    queryKey: ["episodes", character.id],
    queryFn: () => fetchEpisodes(character.episode),
  });
}
