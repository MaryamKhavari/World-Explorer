// lib/countries.js
//
// REST Countries shut down its old, unauthenticated v3.1 API (the one this
// assignment's brief was written against). The replacement, v5, requires a
// free API key and returns a different response shape and different field
// names. Rather than rewrite every page/component, this file normalizes a
// v5 record back into the old v3.1-shaped object the rest of the app
// already expects (name.common, cca3, capital[], flags.png, etc.), so only
// this file had to change.
//
// Get a free key (no credit card) at https://restcountries.com/sign-up,
// then put it in .env.local as:
//   RESTCOUNTRIES_API_KEY=your_key_here

const API_BASE = "https://api.restcountries.com/countries/v5";
const API_KEY = process.env.RESTCOUNTRIES_API_KEY;

// v5 has no field-count limit (v3.1 capped at 10), so we can ask for
// everything every page on this site needs in one shot.
const FIELDS =
  "names.common,names.official,codes.alpha_3,capitals,region,subregion,population,flag.url_png,flag.description,languages,currencies,timezones,links.google_maps";

function authHeaders() {
  if (!API_KEY) {
    throw new Error(
      "Missing RESTCOUNTRIES_API_KEY. Sign up for a free key at https://restcountries.com/sign-up " +
        "and add it to .env.local as RESTCOUNTRIES_API_KEY=your_key_here, then restart `npm run dev`."
    );
  }
  return { Authorization: `Bearer ${API_KEY}` };
}

// Convert one v5 record into the old v3.1-shaped object the components
// in this project expect.
function normalizeCountry(raw) {
  return {
    name: {
      common: raw.names?.common,
      official: raw.names?.official,
    },
    cca3: raw.codes?.alpha_3,
    capital: (raw.capitals || []).map((c) => c.name).filter(Boolean),
    region: raw.region,
    subregion: raw.subregion,
    population: raw.population,
    flags: {
      png: raw.flag?.url_png,
      alt: raw.flag?.description,
    },
    // v5 returns languages as an array — fold it back into the old
    // { code: "English" } map shape so formatLanguages() below is unchanged.
    languages: Object.fromEntries(
      (raw.languages || []).map((l) => [l.bcp47 || l.iso639_1 || l.iso639_3, l.name])
    ),
    // v5 returns currencies as an array — same idea.
    currencies: Object.fromEntries(
      (raw.currencies || []).map((c) => [c.code, { name: c.name, symbol: c.symbol }])
    ),
    timezones: raw.timezones || [],
    maps: {
      googleMaps: raw.links?.google_maps,
    },
  };
}

/**
 * Fetch every country.
 * Cached (force-cache) — this list barely changes, so it can be statically
 * rendered and reused across requests / builds.
 *
 * The free plan caps `limit` at 100 per request, so the ~249-country list
 * is paginated in the background — callers still just get one flat array.
 */
export async function getAllCountries() {
  // This page can be statically rendered and cached.
  const headers = authHeaders();
  const objects = [];
  let offset = 0;
  let more = true;

  while (more) {
    const res = await fetch(
      `${API_BASE}?limit=100&offset=${offset}&response_fields=${FIELDS}`,
      { headers, cache: "force-cache" }
    );

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      const message = body?.errors?.[0]?.message || `status ${res.status}`;
      throw new Error(`Failed to fetch countries: ${message}`);
    }

    const json = await res.json();
    objects.push(...(json.data?.objects || []));
    more = Boolean(json.data?.meta?.more);
    offset += json.data?.meta?.limit || 100;
  }

  return objects
    .map(normalizeCountry)
    .sort((a, b) => a.name.common.localeCompare(b.name.common));
}

/**
 * Fetch a single country by its cca3 (alpha-3) code.
 * Dynamic (no-store) — always pulls a fresh copy for the details page.
 */
export async function getCountryByCode(code) {
  // This page fetches fresh data every time.
  const headers = authHeaders();
  const res = await fetch(
    `${API_BASE}/codes.alpha_3/${code}?response_fields=${FIELDS}`,
    { headers, cache: "no-store" }
  );

  if (!res.ok) {
    return null;
  }

  const json = await res.json();
  const raw = json.data?.objects?.[0];
  return raw ? normalizeCountry(raw) : null;
}

export function formatLanguages(languages) {
  if (!languages || Object.keys(languages).length === 0) return "Not available";
  return Object.values(languages).join(", ");
}

export function formatCurrencies(currencies) {
  if (!currencies || Object.keys(currencies).length === 0) return "Not available";
  return Object.values(currencies)
    .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ""}`)
    .join(", ");
}

export function formatTimezones(timezones) {
  if (!timezones || timezones.length === 0) return "Not available";
  return timezones.join(", ");
}

export const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
