import './CharacterCardSmall.css'
import CardShape from '../assets/card-shape.svg'
import StarShape from '../assets/star.svg'

type CharacterCardSmallProps = {
    name: string;
    image: string;
    onDetails: () => void;
};

export default function CharacterCardSmall({name, image, onDetails}: CharacterCardSmallProps){
    return(
            <article className='card-content'>
                <img src={CardShape} alt="" className='card-shape'/>
                <div className='character-info'>
                    <img src={image} alt="character image" className='character-image'/>
                    <p className='character-name'>{name}</p>
                    <div className='card-buttons'>
                        <button type='button' className='details-button' onClick={onDetails}>Details</button>
                        <button type='button' className='favorite-button'>
                            <img src={StarShape} alt="" className='star' aria-label={`Add ${name} to favorites`}/>
                        </button>
                    </div>
                </div>
            </article>
    )
}