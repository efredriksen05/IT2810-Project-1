import './CharactersPage.css'

import { useEffect, useState } from "react";
import CharacterCardSmall from "../components/CharacterCardSmall";
import CharacterDetailCard from "../components/CharacterDetailCard";
import SearchIcon from "../assets/search.svg"

import type { Character } from "../types/Character";

type FilterCategory = "gender" | "species" | "status";

const filters: { title: string, key: FilterCategory, options: string[] }[] = [
    { title: 'Gender', key: 'gender', options: ['Female', 'Male', 'Unknown'] },
    { title: 'Species', key: 'species', options: ['Human', 'Alien', 'Unknown'] },
    { title: 'Status', key: 'status', options: ['Alive', 'Dead', 'Unknown'] }
];

export default function CharactersPage() {

    const [characters, setCharacters] = useState<Character[]>([]);
    const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
    const [searchQuery, setsearchQuery] = useState("");
    const [selectedFilters, setSelectedFilters] = useState<Record<FilterCategory, string[]>>(() => {
        const storedFilters = sessionStorage.getItem("selectedFilters");

        if (storedFilters) {
            return JSON.parse(storedFilters);
        }

        return {
            gender: [],
            species: [],
            status: []
        };
    });
    const [favoriteCharacterIds, setFavoriteCharacterIds] = useState<number[]>(() => {
        const storedFavorites = localStorage.getItem("favoriteCharacterIds");

        if (storedFavorites) {
            return JSON.parse(storedFavorites);
        }

        return [];
    });

    useEffect(() => {
        sessionStorage.setItem(
            "selectedFilters",
            JSON.stringify(selectedFilters)
        );
    }, [selectedFilters]);

    useEffect(() => {
        localStorage.setItem(
            "favoriteCharacterIds",
            JSON.stringify(favoriteCharacterIds)
        );
    }, [favoriteCharacterIds]);

    useEffect(() => {
        async function fetchCharacters() {
            try {
                const response = await fetch("https://rickandmortyapi.com/api/character");

                if (!response.ok) {
                    throw new Error(`Could not fetch characters: ${response.status}`)
                }

                const data = await response.json();
                setCharacters(data.results);
            }
            catch (error) {
                console.error(error);
            }
        }
        fetchCharacters()
    }, [])

    const filteredCharacters = characters.filter((character) => {
        const matchesSearch = character.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilters = filters.every((filter) => {
            const selectedOptions = selectedFilters[filter.key];

            if (selectedOptions.length === 0) {
                return true;
            }

            return selectedOptions.includes(character[filter.key].toLowerCase());
        });

        return matchesSearch && matchesFilters;
    });

    function handleFilterChange(category: FilterCategory, value: string, checked: boolean) {
        setSelectedFilters((previousFilters) => ({
            ...previousFilters,
            [category]: checked
                ? [...previousFilters[category], value]
                : previousFilters[category].filter((selectedValue) => selectedValue !== value)
        }));
    }

    function handleToggleFavorite(characterId: number) {
        setFavoriteCharacterIds((previousFavorites) =>
            previousFavorites.includes(characterId)
                ? previousFavorites.filter((id) => id !== characterId)
                : [...previousFavorites, characterId]
        );
    }

    function showPreviousCharacter() {
        if (!selectedCharacter) return;

        const currentIndex = filteredCharacters.findIndex(
            (character) => character.id === selectedCharacter.id
        );

        if (currentIndex === -1) return;

        const previousIndex =
            currentIndex === 0 ? filteredCharacters.length - 1 : currentIndex - 1;

        setSelectedCharacter(filteredCharacters[previousIndex]);
    }

    function showNextCharacter() {
        if (!selectedCharacter) return;

        const currentIndex = filteredCharacters.findIndex(
            (character) => character.id === selectedCharacter.id
        );

        if (currentIndex === -1) return;

        const nextIndex =
            currentIndex === filteredCharacters.length - 1 ? 0 : currentIndex + 1;

        setSelectedCharacter(filteredCharacters[nextIndex]);
    }

    return (
        <main className="content">
            <section className='search-area' aria-label='Characters'>
                <form className="searchbar" onSubmit={(event) => event.preventDefault()}>
                    <input type="search" id='character-search' name='search' className="searchfield" placeholder="Enter character name..." value={searchQuery} onChange={(event) => setsearchQuery(event.target.value)} />
                    <button type="submit" className="search-button">
                        <img src={SearchIcon} alt="" className='search-icon' />
                    </button>
                </form>
                <section className='character-cards'>
                    {filteredCharacters.map((character) => (
                        <CharacterCardSmall
                            key={character.id}
                            name={character.name}
                            image={character.image}
                            isFavorite={favoriteCharacterIds.includes(character.id)}
                            onToggleFavorite={() => handleToggleFavorite(character.id)}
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
                                    <input type="checkbox" name={filter.key} value={option.toLowerCase()} checked={selectedFilters[filter.key].includes(option.toLowerCase())} onChange={(event) => handleFilterChange(filter.key, event.target.value, event.target.checked)} /> {option}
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
                    isFavorite={favoriteCharacterIds.includes(selectedCharacter.id)}
                    onToggleFavorite={() => handleToggleFavorite(selectedCharacter.id)}
                />
            )}
        </main>
    )
}
