import "./CharacterCardSmall.css";
import CardShape from "../assets/card-shape.svg";
import StarShape from "../assets/star.svg";
import StarFilledShape from "../assets/star-filled.svg";

type CharacterCardSmallProps = {
  name: string;
  image: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onDetails: () => void;
};

export default function CharacterCardSmall({
  name,
  image,
  isFavorite,
  onToggleFavorite,
  onDetails,
}: CharacterCardSmallProps) {
  return (
    <article className="card-content">
      <div className="small-card-frame">
        <img src={CardShape} alt="" className="card-shape" />

        <div className="character-info">
          <img src={image} alt={name} className="character-image" />
          <p className="character-name">{name}</p>

          <div className="card-buttons">
            <button
              type="button"
              className="details-button"
              onClick={onDetails}
            >
              Details
            </button>
          </div>
        </div>

        <button
          type="button"
          className="favorite-button"
          onClick={onToggleFavorite}
          aria-label={
            isFavorite
              ? `Remove ${name} from favorites`
              : `Add ${name} to favorites`
          }
        >
          <img
            src={isFavorite ? StarFilledShape : StarShape}
            alt=""
            className={`star ${isFavorite ? "star-favorite" : ""}`}
          />
        </button>
      </div>
    </article>
  );
}
