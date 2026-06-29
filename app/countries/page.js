import Link from "next/link";
import CountryCard from "../../components/CountryCard";
import { getAllCountries, REGIONS } from "../../lib/countries";

export const metadata = {
  title: "Countries",
};

function buildHref(base, params) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) search.set(key, value);
  });
  const query = search.toString();
  return query ? `${base}?${query}` : base;
}

export default async function CountriesPage({ searchParams }) {
  // This page can be statically rendered and cached.
  const countries = await getAllCountries();

  const region = searchParams?.region;
  const sort = searchParams?.sort;

  let visible = region
    ? countries.filter((c) => c.region === region)
    : countries;

  if (sort === "population") {
    visible = [...visible].sort((a, b) => (b.population || 0) - (a.population || 0));
  }

  return (
    <div className="container page-section">
      <div className="page-header" style={{ border: "none", padding: "0 0 8px" }}>
        <span className="eyebrow">{countries.length} countries on file</span>
        <h1>Explore Countries</h1>
        <p className="lede">
          Browse the full atlas. Filter by region or sort by population, then
          open any country for the full picture.
        </p>
      </div>

      <div className="filter-bar">
        <span className="filter-bar__label">Region</span>
        <div className="filter-bar__group">
          <Link
            href={buildHref("/countries", { sort })}
            className={`pill ${!region ? "pill--active" : ""}`}
          >
            All
          </Link>
          {REGIONS.map((r) => (
            <Link
              key={r}
              href={buildHref("/countries", { region: r, sort })}
              className={`pill ${region === r ? "pill--active" : ""}`}
            >
              {r}
            </Link>
          ))}
        </div>
      </div>

      <div className="filter-bar">
        <span className="filter-bar__label">Sort</span>
        <div className="filter-bar__group">
          <Link
            href={buildHref("/countries", { region })}
            className={`pill ${sort !== "population" ? "pill--active" : ""}`}
          >
            Name (A–Z)
          </Link>
          <Link
            href={buildHref("/countries", { region, sort: "population" })}
            className={`pill ${sort === "population" ? "pill--active" : ""}`}
          >
            Population (high → low)
          </Link>
        </div>
      </div>

      <p className="result-count">
        Showing {visible.length} {visible.length === 1 ? "country" : "countries"}
      </p>

      <div className="country-grid">
        {visible.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}
