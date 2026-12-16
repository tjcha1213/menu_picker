# Dinner Roulette

A minimal, responsive cuisine wheel that helps indecisive people find dinner nearby.

## Features

- Location search and browser geolocation
- Animated cuisine wheel
- Up to 40 nearby restaurants matching the selected cuisine, with delivery status shown when available
- Interactive restaurant map and a one-click new round
- GitHub issue notification when a restaurant is selected
- Google Maps rating and rating count for the selected restaurant
- Verified localized restaurant names when available, with server-side phonetic transliteration for otherwise non-Latin names
- Responsive desktop and mobile layouts
- No build step; map and restaurant discovery use OpenStreetMap services

## GitHub notification setup

The notification endpoint runs as a Vercel Function in `api/notify.mjs`. Add a
fine-grained GitHub token to the Vercel project as `GITHUB_ISSUES_TOKEN`. Limit
the token to the `tjcha1213/menu_picker` repository with **Issues: Read and
write** permission. Never expose this token in browser code or commit it.

## Restaurant review setup

The rating endpoint runs as a Vercel Function in `api/reviews.mjs`. Enable Places
API (New) in Google Cloud, then add its private server-side key to the Vercel
project as `GOOGLE_PLACES_API_KEY`. Keep it out of browser code. Ratings appear
only when Google Maps returns a nearby name-matched restaurant; the interface
never generates fallback scores. Google Maps content is fetched on demand and
is not persisted by the server. Set a Google Cloud quota and billing alert before
production use; rating fields use the Text Search Enterprise SKU.

## International restaurant names

Restaurant names use verified localized or Latin-script names from OpenStreetMap
when available. If a restaurant name has no Latin-script alternate,
`api/romanize.mjs` adds a best-effort phonetic spelling in parentheses. Japanese
uses Kuroshiro and Kuromoji for context-aware Hepburn-style romanization; other
scripts use broad Unicode transliteration. This fallback requires no
API key.

## Local preview

```sh
python3 -m http.server 4175
```

Then open `http://127.0.0.1:4175/`.
