import SearchIcon from "../assets/search.svg";

//use props to send the values to CharactersPage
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
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <button type="submit" className="search-button">
        <img src={SearchIcon} alt="search-icon" className="search-icon" />
      </button>
    </form>
  );
}
