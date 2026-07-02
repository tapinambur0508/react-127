import { useState } from "react";

const TAGS = [
  "Apple",
  "Microsoft",
  "Microsemi",
  "MetaBank",
  "Meta",
  "Netflix",
  "Google",
  "Nvidia",
];

function TagManager() {
  const [tags, setTags] = useState<string[]>(TAGS);
  const [search, setSearch] = useState<string>("");

  const handleDelete = (tag: string) => {
    setTags((prevTags) => prevTags.filter((t) => t !== tag));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    setSearch(value);
  };

  const filteredTags = tags.filter((tag) => {
    return tag.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <section>
      <div>
        <input placeholder="Search" onChange={handleSearchChange} />
      </div>

      {filteredTags.map((tag) => (
        <span key={tag}>
          {tag} <button onClick={(event) => handleDelete(tag)}>X</button>
        </span>
      ))}
    </section>
  );
}

export default TagManager;
