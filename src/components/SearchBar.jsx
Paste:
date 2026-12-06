import { useMemo, useState } from "react";
import { Search, X, ArrowRight } from "lucide-react";

import "../styles/searchbar.css";

export default function SearchBar({
  items = [],
  placeholder = "Search BIOVERSE...",
  onSelect,
  onSearch,
}) {
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    return items
      .filter((item) => {
        const searchableText = [
          item.title,
          item.name,
          item.description,
          item.category,
          item.discipline,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(searchTerm);
      })
      .slice(0, 8);
  }, [items, query]);

  function handleChange(event) {
    const value = event.target.value;
    setQuery(value);

    if (onSearch) {
      onSearch(value);
    }
  }

  function handleSelect(item) {
    if (onSelect) {
      onSelect(item);
    }

    setQuery("");
  }

  function clearSearch() {
    setQuery("");

    if (onSearch) {
      onSearch("");
    }
  }

  return (
    <div className="bioverse-searchbar">
      <div className="searchbar-input-wrapper">
        <Search size={19} />

        <input
          type="search"
          value={query}
          onChange={handleChange}
          placeholder={placeholder}
          aria-label="Search BIOVERSE"
          aria-expanded={filteredItems.length > 0}
          autoComplete="off"
        />

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            className="searchbar-clear"
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {query.trim() && (
        <div className="searchbar-results">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <button
                type="button"
                key={item.id || item.path || index}
                className="searchbar-result"
                onClick={() => handleSelect(item)}
              >
                <span className="searchbar-result-info">
                  <strong>{item.title || item.name || "Untitled"}</strong>

                  {item.description && (
                    <small>{item.description}</small>
                  )}

                  {item.category && (
                    <span className="searchbar-category">
                      {item.category}
                    </span>
                  )}
                </span>

                <ArrowRight size={17} />
              </button>
            ))
          ) : (
            <div className="searchbar-empty">
              <Search size={20} />
              <p>No matching results found.</p>
              <small>Try another keyword.</small>
            </div>
          )}
        </div>
      )}
    </div>
  );
}