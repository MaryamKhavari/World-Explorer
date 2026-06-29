export default function CountriesLoading() {
  return (
    <div className="container page-section">
      <div className="page-header" style={{ border: "none", padding: "0 0 8px" }}>
        <span className="eyebrow">Loading…</span>
        <h1>Explore Countries</h1>
      </div>

      <div className="skeleton-grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div className="skeleton-card" key={i}>
            <div className="skeleton-block" />
            <div className="skeleton-card__body">
              <div className="skeleton-block skeleton-line" style={{ width: "40%" }} />
              <div className="skeleton-block skeleton-line" style={{ width: "70%" }} />
              <div className="skeleton-block skeleton-line" style={{ width: "55%" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
