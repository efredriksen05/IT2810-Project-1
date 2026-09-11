import './CharactersPage.css'

import { useEffect, useState } from "react";
import CharacterCardSmall from "../components/CharacterCardSmall";
import CharacterDetailCard from "../components/CharacterDetailCard";
import SearchIcon from "../assets/search.svg"

import type { Character } from "../types/Character";

const filters = [
    {title: 'Gender', options: ['Female', 'Male', 'Unknown'] },
    {title: 'Species', options: ['Human', 'Aileen', 'Unknown']},
    {title: 'Status', options: ['Alive', 'Dead', 'Unknown']}
];

export default function CharactersPage(){

    const [characters, setCharacters] = useState<Character[]>([]);
    const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
    
    useEffect(() => {
        async function fetchCharacters(){
            try{
                const response = await fetch("https://rickandmortyapi.com/api/character");
    
                if (!response.ok) {
                    throw new Error(`Could not fetch characters: ${response.status}`)
                }
    
                const data = await response.json();
                setCharacters(data.results);
            } 
            catch(error) {
                console.error(error);
            }
        }
        fetchCharacters()
    }, [])

    function showPreviousCharacter(){
        if (!selectedCharacter) return;

        const currentIndex = characters.findIndex(
            (character) => character.id === selectedCharacter.id
        );

        const previousIndex =
            currentIndex === 0 ? characters.length - 1 : currentIndex - 1;
 
        setSelectedCharacter(characters[previousIndex]);
    }

    function showNextCharacter(){
        if (!selectedCharacter) return;

        const currentIndex = characters.findIndex(
            (character) => character.id === selectedCharacter.id
        );

        const nextIndex =
            currentIndex === characters.length - 1 ? 0 : currentIndex + 1;

        setSelectedCharacter(characters[nextIndex]);
    }

    return(
            <main className="content">
                <section className='search-area' aria-label='Characters'>
                    <form className="searchbar">
                        <input type="search" id='character-search' name='search' className="searchfield" placeholder="Enter character name..."/>
                        <button type="submit" className="search-button">
                            <img src={SearchIcon} alt="" className='search-icon'/>
                        </button>
                    </form>
                    <section className='character-cards'>
                        {characters.map((character) => (
                            <CharacterCardSmall
                                key={character.id}
                                name={character.name}
                                image={character.image}
                                onDetails={() => setSelectedCharacter(character)}
                            />
                        ))}
                    </section>
                </section>
                <div className='filter-area' aria-label='Filters'>
                    <aside className='filter-group'>
                        {filters.map((filter) => (
                            <fieldset key={filter.title} className='filter-group'>
                                <legend>{filter.title}</legend>
                                {filter.options.map((option) => (
                                    <label key={option} className='checkbox-option'>
                                        <input type="checkbox" name={filter.title.toLowerCase()} value={option.toLowerCase()}/> {option}
                                    </label>
                                ))}
                            </fieldset>
                        ))}
                    </aside>
                </div>
                {selectedCharacter && (
                    <CharacterDetailCard
                        character={selectedCharacter}
                        onClose={() => setSelectedCharacter(null)}
                        onPrevious={showPreviousCharacter}
                        onNext={showNextCharacter}
                    />
                )}
            </main>
    )
}