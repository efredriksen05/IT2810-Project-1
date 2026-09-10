import "./CharacterDetailCard.css";
import type { Character } from "../types/Character";

type CharacterDetailCardProps = {
  character: Character;
  onClose: () => void;
}

export default function CharacterDetailCard({ character, onClose }: CharacterDetailCardProps) {
  return (
    <article className='detail-card'>
      <button type='button' className='close-button' onClick={onClose}>
        X
      </button>

      <div className='detail-info'>
        <h2>{character.name}</h2>
        <p><strong>Gender:</strong> {character.gender}</p>
        <p><strong>Species:</strong> {character.species}</p>
        <p><strong>Origin:</strong> {character.origin.name}</p>
        <p><strong>Status:</strong> {character.status}</p>
      </div>

      <img
        src={character.image}
        alt={character.name}
        className='detail-character-image'
      />
    </article>
  )
}