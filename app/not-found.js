import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="container not-found">
      <span className="not-found__code">404 · OFF THE MAP</span>
      <h1>This place isn’t on the atlas.</h1>
      <p className="lede" style={{ margin: "0 auto 28px" }}>
        The page or country code you’re looking for doesn’t exist. Double
        check the URL, or head back to the list of countries.
      </p>
      <div className="hero__actions" style={{ justifyContent: "center" }}>
        <Link href="/countries" className="btn btn--primary">
          Back to countries
        </Link>
        <Link href="/" className="btn btn--ghost">
          Go home
        </Link>
      </div>
    </div>
  );
}
