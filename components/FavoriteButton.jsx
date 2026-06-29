"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "world-explorer:favorites";

function readFavorites() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeFavorites(codes) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(codes));
  } catch {
    // localStorage may be unavailable (private mode, etc.) — fail silently.
  }
}

/**
 * A small client "island" inside the otherwise server-rendered CountryCard.
 * Keeps its own favorite/unfavorite state in localStorage, so the rest of
 * the card can stay a server component.
 */
export default function FavoriteButton({ code, name }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setIsFavorite(readFavorites().includes(code));
  }, [code]);

  function toggleFavorite(event) {
    event.preventDefault();
    const current = readFavorites();
    const next = current.includes(code)
      ? current.filter((c) => c !== code)
      : [...current, code];

    writeFavorites(next);
    setIsFavorite(next.includes(code));
  }

  return (
    <button
      type="button"
      className={`fav-btn ${isFavorite ? "is-active" : ""}`}
      onClick={toggleFavorite}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`
      }
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      {isFavorite ? "★" : "☆"}
    </button>
  );
}
