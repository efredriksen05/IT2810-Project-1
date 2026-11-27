import type { Character } from "../types/Character";
import type { Episode } from "../types/Episode";

const apiUrl = "https://rickandmortyapi.com/api";

// AI was used to create the fetchCharacters function
export async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch(`${apiUrl}/character`);

  if (!response.ok) {
    throw new Error(`Could not fetch characters: ${response.status}`);
  }

  const data = await response.json();
  return data.results;
}

// AI was used to create the fetchEpisodes function
export async function fetchEpisodes(episodeUrls: string[]): Promise<Episode[]> {
  const episodeIds = episodeUrls
    .map((episodeUrl) => episodeUrl.split("/").pop())
    .join(",");

  const response = await fetch(`${apiUrl}/episode/${episodeIds}`);

  if (!response.ok) {
    throw new Error(`Could not fetch episodes: ${response.status}`);
  }

  const data = await response.json();

  // The API returns a single object instead of an array for one episode
  return Array.isArray(data) ? data : [data];
}
