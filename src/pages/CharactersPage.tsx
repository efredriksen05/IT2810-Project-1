import { useEffect, useState } from "react";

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
            {characters.map((character) => (
                <div key={character.id}>{character.name}
                <img src={character.image} alt="" />
                </div>
            ))}
        </>
    )
}