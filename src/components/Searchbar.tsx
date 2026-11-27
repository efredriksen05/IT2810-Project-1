import "./Searchbar.css";
import SearchIcon from "../assets/search.svg";

//Values recived from CharactersPage as props
type SearchBarProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

export default function Searchbar({
  searchQuery,
  onSearchChange,
}: SearchBarProps) {
  return (
    <form className="searchbar" onSubmit={(event) => event.preventDefault()}>
      <input
        type="search"
        id="character-search"
        name="search"
        className="searchfield"
        placeholder="Enter a character name..."
        aria-label="Search characters"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <button type="submit" className="search-button" aria-label="Search">
        <img src={SearchIcon} alt="" className="search-icon" />
      </button>
    </form>
  );
}
