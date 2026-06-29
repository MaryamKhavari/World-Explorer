<<<<<<< HEAD
# World Explorer

World Explorer is a Next.js project that allows users to explore countries around the world.

## Features

- App Router
- File-based routing
- Shared layout
- Dynamic routes
- Server components
- Client components
- Real API data fetching
- Static rendering and caching
- Dynamic rendering
- Search functionality

### Bonus features included

- Region filter (Africa, Americas, Asia, Europe, Oceania) on the Countries page
- Sort countries by population
- `loading.js` loading states (root and Countries route)
- Custom `not-found.js` 404 page
- `generateMetadata()` for dynamic country detail page titles
- Dark mode (follows system `prefers-color-scheme`)
- Favorite countries, saved with a small client component + `localStorage`
- Mobile-friendly navbar with a hamburger menu

## Pages

| Route                | Description                                              |
| --------------------- | --------------------------------------------------------- |
| `/`                   | Home page with hero section and live stats               |
| `/countries`          | Browse all countries, filter by region, sort by population |
| `/countries/[code]`   | Full details for one country, e.g. `/countries/JPN`       |
| `/search`             | Live search-as-you-type over the country list             |
| `/about`              | What the project does and which concepts it practices     |

## API Used

[REST Countries API](https://restcountries.com) (v5)

- `GET https://api.restcountries.com/countries/v5` — paginated country list (cached, `cache: "force-cache"`)
- `GET https://api.restcountries.com/countries/v5/codes.alpha_3/{code}` — single country (dynamic, `cache: "no-store"`)

REST Countries retired its old, unauthenticated `v3.1` endpoints (the ones
referenced in the original brief) and now requires a free API key on every
request. `lib/countries.js` calls the new `v5` API and normalizes its
response back into the field names the rest of the app uses, so no other
file had to change.

## Project Structure

```
app/
  layout.js
  page.js
  loading.js
  not-found.js
  about/
    page.js
  countries/
    page.js
    loading.js
    [code]/
      page.js
  search/
    page.js

components/
  Navbar.jsx
  Footer.jsx
  CountryCard.jsx
  CountrySearch.jsx
  FavoriteButton.jsx

lib/
  countries.js

styles/
  globals.css
```

## API Key Setup

This project needs a free REST Countries API key to fetch data.

1. Sign up at <https://restcountries.com/sign-up> (free, no credit card — 500 requests/month)
2. Copy `.env.local.example` to `.env.local`
3. Paste your key in: `RESTCOUNTRIES_API_KEY=your_key_here`

## Run Locally

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```
npm run build
npm run start
```
=======
# World-Explorer
>>>>>>> 4bda3ec5d1da1f8c029651168852a84456f07f59
