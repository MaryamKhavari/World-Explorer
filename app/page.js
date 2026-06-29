import Link from "next/link";
import { getAllCountries } from "../lib/countries";

export default async function HomePage() {
  // This page can be statically rendered and cached.
  const countries = await getAllCountries();

  const regionCount = new Set(countries.map((c) => c.region).filter(Boolean)).size;
  const totalPopulation = countries.reduce((sum, c) => sum + (c.population || 0), 0);
  const populationInBillions = (totalPopulation / 1_000_000_000).toFixed(1);

  return (
    <>
      <section className="hero graticule">
        <div className="container">
          <span className="eyebrow">Live data · REST Countries API</span>
          <h1>
            Explore every country on the map — flags, capitals, currencies,
            and time zones, one click away.
          </h1>
          <p className="lede">
            Explore countries around the world and learn about their flags,
            capitals, populations, currencies, and languages.
          </p>

          <div className="hero__actions">
            <Link href="/countries" className="btn btn--primary">
              Explore countries →
            </Link>
            <Link href="/search" className="btn btn--ghost">
              Search for a country
            </Link>
          </div>

          <div className="hero__stats">
            <div className="stat">
              <span className="stat__value">{countries.length}</span>
              <span className="stat__label">Countries mapped</span>
            </div>
            <div className="stat">
              <span className="stat__value">{regionCount}</span>
              <span className="stat__label">Regions covered</span>
            </div>
            <div className="stat">
              <span className="stat__value">{populationInBillions}B</span>
              <span className="stat__label">People counted</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <span className="eyebrow">Where to start</span>
          <div className="about-list" style={{ marginTop: "24px" }}>
            <li>
              <strong style={{ color: "var(--ink)" }}>Countries</strong> — browse
              the full atlas, filter by region, sort by population.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>Search</strong> — jump
              straight to a country by typing its name.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>Details</strong> — open
              any country for capital, languages, currencies, time zones, and
              a Google Maps link.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>About</strong> — what
              this project is, and the Next.js concepts it practices.
            </li>
          </div>
        </div>
      </section>
    </>
  );
}
