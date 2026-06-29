import CountrySearch from "../../components/CountrySearch";
import { getAllCountries } from "../../lib/countries";

export const metadata = {
  title: "Search",
};

export default async function SearchPage() {
  // This page can be statically rendered and cached — the country list is
  // fetched once on the server, then handed to the client component, which
  // does the interactive, by-keystroke filtering in the browser.
  const countries = await getAllCountries();

  return (
    <div className="container page-section">
      <div className="page-header" style={{ border: "none", padding: "0 0 8px" }}>
        <span className="eyebrow">Find a country</span>
        <h1>Search</h1>
        <p className="lede">
          Type a country name to filter the atlas instantly — no page reload.
        </p>
      </div>

      <CountrySearch countries={countries} />
    </div>
  );
}
