import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onSearch: (search: string) => void;
}

function SearchBox({ onSearch }: SearchBoxProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search"
      className={css.searchInput}
      onChange={handleChange}
    />
  );
}

export default SearchBox;
