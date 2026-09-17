import "./CharacterDetailCard.css";
import { useQuery } from '@tanstack/react-query'

import type { Character } from "../types/Character";
import DetailCardShape from "../assets/detail-card-shape.svg";
import ArrowLeft from "../assets/arrow-left.svg";
import ArrowRight from "../assets/arrow-right.svg";
import X from "../assets/X.svg";
import Star from "../assets/star.svg";
import StarFilled from "../assets/star-filled.svg";

type CharacterDetailCardProps = {
  character: Character;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

type Episode = {
  id: number;
  name: string;
  episode: string;
};

// AI was used to create the fetchEpisodes function
async function fetchEpisodes(character: Character): Promise<Episode[]> {
  const episodeIds = character.episode
    .map((episodeUrl) => episodeUrl.split('/').pop())
    .join(',');

  const response = await fetch(
    `https://rickandmortyapi.com/api/episode/${episodeIds}`
  );

  if (!response.ok) {
    throw new Error(`Could not fetch episodes: ${response.status}`);
  }

  const data = await response.json();

  return Array.isArray(data) ? data : [data];
}

export default function CharacterDetailCard({
  character,
  onClose,
  onPrevious,
  onNext,
  isFavorite,
  onToggleFavorite,
}: CharacterDetailCardProps) {
  
  const { data: episodes = [] } = useQuery({
    queryKey: ['episodes', character.id],
    queryFn: () => fetchEpisodes(character)
  });

  return (
    <div className="detail-overlay" role="dialog" aria-modal="true" aria-labelledby="character-detail-title">
      <button
        type="button"
        className="previous-button"
        onClick={onPrevious}
        aria-label="Previous character"
      >
        <img src={ArrowLeft} alt="" className="navigation-arrow" />
      </button>

      <article className="detail-card">
        <button
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Close character details"
        >
          <img src={X} alt="" />
        </button>

        <div className="detail-info">
          <div className="detail-heading">
            <h2 id="character-detail-title">{character.name}</h2>
          </div>

          <div className="character-facts">
            <p>
              <strong>Gender:</strong> {character.gender}
            </p>
            <p>
              <strong>Origin:</strong> {character.origin.name}
            </p>
            <p>
              <strong>Species:</strong> {character.species}
            </p>
            <p>
              <strong>Status:</strong> {character.status}
            </p>
          </div>

          <div className="detail-episodes">
            <h3>Episodes</h3>
            <ul>
              {episodes.map((episode) => (
                <li key={episode.id}>
                  {episode.episode} - {episode.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="detail-image-section">
          <button
            type="button"
            className="detail-favorite-button"
            onClick={onToggleFavorite}
            aria-label={
              isFavorite
                ? `Remove ${character.name} from favorites`
                : `Add ${character.name} to favorites`
            }
          >
            <img
              src={isFavorite ? StarFilled : Star}
              alt=""
              className={`detail-star ${isFavorite ? "detail-star-favorite" : ""
                }`}
            />
          </button>

          <div className="detail-image-frame">
            <img src={DetailCardShape} alt="" className="detail-card-shape" />

            <img
              src={character.image}
              alt={character.name}
              className="detail-character-image"
            />
          </div>
        </div>
      </article>

      <button
        type="button"
        className="next-button"
        onClick={onNext}
        aria-label="Next character"
      >
        <img src={ArrowRight} alt="" className="navigation-arrow" />
      </button>
    </div>
  );
}
