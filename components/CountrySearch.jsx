"use client";

import { useMemo, useState } from "react";
import CountryCard from "./CountryCard";

export default function CountrySearch({ countries }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    return countries.filter((country) =>
      country.name.common.toLowerCase().includes(term) ||
      country.name.official.toLowerCase().includes(term)
    );
  }, [countries, query]);

  return (
    <div>
      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “Japan”, “Germany”, or “Afghanistan”…"
          aria-label="Search countries by name"
          autoFocus
        />
      </div>

      {query.trim() === "" && (
        <p className="search-empty">
          Start typing a country name to see matching results.
        </p>
      )}

      {query.trim() !== "" && results.length === 0 && (
        <p className="search-empty">
          No countries match “{query}”. Try a different spelling.
        </p>
      )}

      {results.length > 0 && (
        <>
          <p className="result-count">
            {results.length} {results.length === 1 ? "match" : "matches"}
          </p>
          <div className="country-grid">
            {results.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
