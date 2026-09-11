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

const filters = [
    {title: 'Gender', options: ['Female', 'Male', 'Unknown'] },
    {title: 'Species', options: ['Human', 'Aileen', 'Unknown']},
    {title: 'Status', options: ['Alive', 'Dead', 'Unknown']}
];

export default function CharactersPage(){

    const [characters, setCharacters] = useState<Character[]>([]);
    const [searchQuery, setsearchQuery] = useState("");
    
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

    const filteredCharacters = characters.filter((character) => character.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return(
            <main className="content">
                <section className='search-area' aria-label='Characters'>
                    <form className="searchbar">
                        <input type="search" id='character-search' name='search' className="searchfield" placeholder="Enter character name..." value={searchQuery} onChange={(event) => setsearchQuery(event.target.value)}/>
                        <button type="submit" className="search-button">
                            <img src={SearchIcon} alt="" className='search-icon'/>
                        </button>
                    </form>
                    <section className='character-cards'>
                        {filteredCharacters.map((character) => (
                            <CharacterCardSmall
                                key={character.id}
                                name={character.name}
                                image={character.image}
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
            </main>
    )
}