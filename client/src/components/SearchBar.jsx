function SearchBar({ onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="search by title"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
export default SearchBar;
