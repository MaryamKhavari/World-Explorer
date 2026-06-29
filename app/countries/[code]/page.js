import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCountryByCode,
  formatLanguages,
  formatCurrencies,
  formatTimezones,
} from "../../../lib/countries";

export async function generateMetadata({ params }) {
  const country = await getCountryByCode(params.code);

  if (!country) {
    return { title: "Country not found" };
  }

  return {
    title: country.name.common,
    description: `Capital, region, population, languages, currencies, and time zones for ${country.name.common}.`,
  };
}

export default async function CountryDetailsPage({ params }) {
  // This page fetches fresh data every time.
  const country = await getCountryByCode(params.code);

  if (!country) {
    notFound();
  }

  const { name, flags, capital, region, subregion, population, languages, currencies, timezones, maps } =
    country;

  return (
    <div className="container details">
      <Link href="/countries" className="details__back">
        ← Back to countries
      </Link>

      <div className="details__top">
        <div className="details__flag-wrap">
          <img
            className="details__flag"
            src={flags?.png}
            alt={flags?.alt || `Flag of ${name.common}`}
          />
        </div>

        <div>
          <span className="details__region">{region}{subregion ? ` · ${subregion}` : ""}</span>
          <h1 className="details__name">{name.common}</h1>
          <p className="details__official">{name.official}</p>

          <div className="details__grid">
            <div className="detail-item">
              <span className="detail-item__label">Capital</span>
              <span className="detail-item__value">{capital?.[0] || "No capital"}</span>
            </div>
            <div className="detail-item">
              <span className="detail-item__label">Population</span>
              <span className="detail-item__value detail-item__value--mono">
                {population?.toLocaleString() || "Not available"}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-item__label">Region</span>
              <span className="detail-item__value">{region || "Not available"}</span>
            </div>
            <div className="detail-item">
              <span className="detail-item__label">Subregion</span>
              <span className="detail-item__value">{subregion || "Not available"}</span>
            </div>
            <div className="detail-item">
              <span className="detail-item__label">Languages</span>
              <span className="detail-item__value">{formatLanguages(languages)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-item__label">Currencies</span>
              <span className="detail-item__value">{formatCurrencies(currencies)}</span>
            </div>
            <div className="detail-item" style={{ gridColumn: "1 / -1" }}>
              <span className="detail-item__label">Time zones</span>
              <span className="detail-item__value detail-item__value--mono">
                {formatTimezones(timezones)}
              </span>
            </div>
          </div>

          <div className="details__actions">
            {maps?.googleMaps && (
              <a
                href={maps.googleMaps}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                View on Google Maps ↗
              </a>
            )}
            <Link href="/countries" className="btn btn--ghost">
              Back to countries
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
