import "./CharacterDetailCard.css";
import { useQuery } from "@tanstack/react-query";

import type { Character } from "../types/Character";
import DetailCardShape from "../assets/detail-card-shape.svg";
import Mars from "../assets/mars.svg";
import Venus from "../assets/venus.svg";
import Globe from "../assets/globe.svg";
import ArrowLeft from "../assets/arrow-left.svg";
import ArrowRight from "../assets/arrow-right.svg";
import UserRound from "../assets/user-round.svg";
import X from "../assets/X.svg";
import Star from "../assets/star.svg";
import StarFilled from "../assets/star-filled.svg";
import { useEffect, useRef, type RefObject } from "react";

type CharacterDetailCardProps = {
  character: Character;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  fallbackFocusRef?: RefObject<HTMLElement | null>;
};

type Episode = {
  id: number;
  name: string;
  episode: string;
};

// AI was used to create the fetchEpisodes function
async function fetchEpisodes(character: Character): Promise<Episode[]> {
  const episodeIds = character.episode
    .map((episodeUrl) => episodeUrl.split("/").pop())
    .join(",");

  const response = await fetch(
    `https://rickandmortyapi.com/api/episode/${episodeIds}`,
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
  fallbackFocusRef,
}: CharacterDetailCardProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const triggeringElement = document.activeElement;
    const fallbackElement = fallbackFocusRef?.current;

    closeButtonRef.current?.focus();

    return () => {
      if (
        triggeringElement instanceof HTMLElement &&
        triggeringElement.isConnected
      ) {
        triggeringElement.focus();
      } else if (fallbackElement?.isConnected) {
        fallbackElement.focus();
      }
    };
  }, [fallbackFocusRef]);

  const {
    data: episodes = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["episodes", character.id],
    queryFn: () => fetchEpisodes(character),
  });

  // Closes detailcard when "esc" is pressed
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const buttons = Array.from(
        dialog.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
      ).filter((button) => button.tabIndex >= 0);

      const firstButton = buttons[0];
      const lastButton = buttons[buttons.length - 1];

      if (!firstButton || !lastButton) return;

      const activeElement = document.activeElement;

      if (!dialog.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastButton : firstButton).focus();
      } else if (event.shiftKey && activeElement === firstButton) {
        event.preventDefault();
        lastButton.focus();
      } else if (!event.shiftKey && activeElement === lastButton) {
        event.preventDefault();
        firstButton.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      className="detail-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="character-detail-title"
    >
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
          ref={closeButtonRef}
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Close character details"
        >
          <img src={X} alt="" />
        </button>

        <div className="detail-scroll-content">
          <div className="detail-info-section">
            <div className="info-heading">
              <h2 id="character-detail-title">{character.name}</h2>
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
                  className={`detail-star ${
                    isFavorite ? "detail-star-favorite" : ""
                  }`}
                />
              </button>
            </div>

            <div className="character-facts">
              <span
                className={`info-field gender-${character.gender.toLowerCase()}`}
              >
                <span className="gender-symbol" aria-hidden="true">
                  {character.gender === "Male" ? (
                    <img src={Mars} alt="" />
                  ) : character.gender === "Female" ? (
                    <img src={Venus} alt="" />
                  ) : (
                    "⚪"
                  )}
                </span>
                {character.gender}
              </span>
              <span className="info-field">
                <img src={UserRound} alt="" /> {character.species}
              </span>
              <span
                className={`info-field status-${character.status.toLowerCase()}`}
              >
                <span aria-hidden="true">●</span> {character.status}
              </span>
            </div>
            <div className="origin-section">
              <img src={Globe} alt="" />
              <div>
                <p>Origin</p>
                {character.origin.name}
              </div>
            </div>

            <div className="detail-episodes-section">
              <div className="episodes-heading">
                <h3>Episodes</h3>
                <span className="info-field">{character.episode.length}</span>
              </div>
              {/* AI was used to create the loading and error states for episodes */}
              {isPending ? (
                <p className="episodes-message" role="status">
                  Loading episodes...
                </p>
              ) : isError ? (
                <div className="episodes-message" role="alert">
                  <p>Could not load episodes.</p>
                  <button
                    type="button"
                    className="retry-button"
                    onClick={() => refetch()}
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <ul>
                  {episodes.map((episode) => (
                    <li key={episode.id}>
                      {episode.episode} - {episode.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="detail-image-section">
            <div className="detail-image-frame">
              <img src={DetailCardShape} alt="" className="detail-card-shape" />

              <img
                src={character.image}
                alt={character.name}
                className="detail-character-image"
              />
            </div>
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
