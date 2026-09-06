import './CharactersPage.css'

import { useEffect, useState } from "react";
import CharacterCardSmall from "../components/CharacterCardSmall";
import SearchIcon from "../assets/search.svg"

type Character = {
    id: number;
    name: string;
    species: string;
    status: string;
    gender: string;
    origin: string;
    image: string;
};

export default function CharactersPage(){

    const [characters, setCharacters] = useState<Character[]>([]);

    
    
    useEffect(() => {
        async function fetchCharacters(){
            try{
                const response = await fetch("https://rickandmortyapi.com/api/character");
    
                if (!response.ok) {
                    throw new Error('Could not fetch characters')
                }
    
                const data = await response.json();
                setCharacters(data.results);
                console.log(data.results)
            } 
            catch(error) {
                console.error(error);
            }
        }
        fetchCharacters()
    }, [])

    return(
        <>
            <section className="content">
                <div className='left'>
                    <form className="searchbar">
                        <input type="search" className="searchfield" placeholder="Enter character name..."/>
                        <button type="submit" className="search-button">
                            <img src={SearchIcon} alt="" className='search-icon'/>
                        </button>
                    </form>
                    <div className='character-cards'>
                        {characters.map((character) => (
                            <CharacterCardSmall
                                key={character.id}
                                name={character.name}
                                image={character.image}
                            />
                        ))}
                    </div>
                </div>
                <div className='right'>
                    <fieldset className='filter-group'>
                        <h2>Gender</h2>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Female
                        </label>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Male
                        </label>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Unknown
                        </label>
                    </fieldset>

                    <fieldset className='filter-group'>
                        <h2>Spieces</h2>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Human
                        </label>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Alieen
                        </label>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Unknown
                        </label>
                    </fieldset>
                    <fieldset className='filter-group'>
                        <h2>Status</h2>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Alive
                        </label>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Dead
                        </label>
                        <label className='checkbox-option'>
                            <input type="checkbox" /> Unknown
                        </label>
                    </fieldset>
                </div>
            </section>
        </>
    )
}