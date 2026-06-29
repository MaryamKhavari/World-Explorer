import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

export default function CountryCard({ country }) {
  const { name, cca3, capital, region, population, flags } = country;

  return (
    <div className="country-card">
      <FavoriteButton code={cca3} name={name.common} />

      <div className="country-card__flag-wrap">
        {/* Plain <img> — flag dimensions vary per country, and this keeps
            the data flowing straight from the API response. */}
        <img
          className="country-card__flag"
          src={flags?.png}
          alt={flags?.alt || `Flag of ${name.common}`}
          loading="lazy"
        />
      </div>

      <div className="country-card__body">
        <span className="country-card__region">{region || "Unknown region"}</span>
        <h2 className="country-card__name">{name.common}</h2>

        <p className="country-card__meta">
          <span>Capital</span>
          <span>{capital?.[0] || "No capital"}</span>
        </p>
        <p className="country-card__meta">
          <span>Population</span>
          <span>{population?.toLocaleString() || "—"}</span>
        </p>

        <div className="country-card__footer">
          <Link href={`/countries/${cca3}`} className="country-card__link">
            View details →
          </Link>
        </div>
      </div>
    </div>
  );
}
