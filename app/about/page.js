export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="container page-section">
      <div className="page-header" style={{ border: "none", padding: "0 0 24px" }}>
        <span className="eyebrow">About this project</span>
        <h1>World Explorer</h1>
        <p className="lede">
          World Explorer is a Next.js project that uses real API data to
          display countries around the world. It practices App Router,
          file-based routing, layouts, server components, client components,
          data fetching, caching, and dynamic routes.
        </p>
      </div>

      <div className="about-card">
        <h2>What the project does</h2>
        <p>
          Visitors can browse every country in a searchable, filterable grid,
          open a dedicated details page for any country, and look up a
          country by name from a dedicated search page. Each country page
          shows its flag, official name, capital, region, subregion,
          population, languages, currencies, time zones, and a link to its
          location on Google Maps.
        </p>
      </div>

      <div className="about-card">
        <h2>Which API is used</h2>
        <p>
          All country data comes from the free{" "}
          <a href="https://restcountries.com" target="_blank" rel="noreferrer">
            REST Countries API
          </a>
          : the full country list is fetched from{" "}
          <code style={{ fontFamily: "var(--font-mono)" }}>/v5/all</code>,
          and a single country&rsquo;s full details are fetched from{" "}
          <code style={{ fontFamily: "var(--font-mono)" }}>
            /v5/alpha/{"{code}"}
          </code>
          .
        </p>
      </div>

      <div className="about-card">
        <h2>Next.js topics practiced</h2>
        <ul className="about-list">
          <li>App Router &amp; file-based routing</li>
          <li>Shared root layout with metadata</li>
          <li>Dynamic routes — /countries/[code]</li>
          <li>Server components for data fetching</li>
          <li>Client components for interactivity</li>
          <li>async/await data fetching</li>
          <li>Static rendering with cache: force-cache</li>
          <li>Dynamic rendering with cache: no-store</li>
          <li>loading.js and not-found.js conventions</li>
          <li>generateMetadata() for dynamic page titles</li>
        </ul>
      </div>
    </div>
  );
}
