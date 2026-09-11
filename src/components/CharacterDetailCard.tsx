import "./CharacterDetailCard.css";
import type { Character } from "../types/Character";
import DetailCardShape from '../assets/detail-card-shape.svg'

type CharacterDetailCardProps = {
  character: Character;
  onClose: () => void;
}

export default function CharacterDetailCard({ character, onClose }: CharacterDetailCardProps) {
  return (
    <div className='detail-overlay'>
      <article className='detail-card'>
        <button type='button' className='close-button' onClick={onClose}>x</button>

        <div className='detail-info'>
          <h2>{character.name}</h2>
          <p><strong>Gender:</strong> {character.gender}</p>
          <p><strong>Species:</strong> {character.species}</p>
          <p><strong>Origin:</strong> {character.origin.name}</p>
          <p><strong>Status:</strong> {character.status}</p>
        </div>

        <div className='detail-image-frame'>
          <img src={DetailCardShape} alt="" className='detail-card-shape' />

          <img
            src={character.image}
            alt={character.name}
            className='detail-character-image'
          />
        </div>
      </article>
    </div>
  )
}