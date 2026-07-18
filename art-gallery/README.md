# LUMEN — 3D Art Gallery

A premium, dark-themed, immersive art gallery built with React (Vite), Tailwind CSS,
React Three Fiber, Framer Motion, GSAP, and Lenis smooth scrolling. Frontend only —
all data is local dummy JSON in `src/data/`.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/sections/` — one component per page section (Hero, FeaturedArtworks, Categories, ExhibitionRoom, Artists, Timeline, Testimonials, FAQ)
- `src/three/` — React Three Fiber scenes: the hero sculpture and the 3D exhibition room
- `src/components/` — shared UI: Navbar, Footer, ArtworkCard, ArtworkModal, CustomCursor, LoadingScreen, ScrollProgress
- `src/context/GalleryContext.jsx` — global state for artworks, likes, and category filter
- `src/data/` — dummy JSON (artworks, artists, categories, testimonials, FAQ)
- `src/hooks/` — `useLenis` (smooth scroll), `useMousePosition`, `useInViewOnce`
- `src/utils/animations.js` — shared Framer Motion variants

## Backend (optional)

This frontend can run entirely on its own using the local dummy JSON in `src/data/`.
To connect it to the companion NestJS + Supabase API instead:

```bash
cp .env.example .env
# edit VITE_API_URL if your API isn't on http://localhost:4000/api
```

With the API running, `GalleryContext` fetches artworks, artists, categories,
testimonials, and FAQs from it automatically and falls back to local JSON if
the API is unreachable — so the site never breaks if the backend is off.

## Notes

- Images are served from `picsum.photos` and `i.pravatar.cc` placeholders — swap in real URLs in `src/data/*.json` (or your Supabase `artworks`/`artists` tables) when ready.
- The custom cursor is disabled automatically on touch devices.
- The 3D exhibition room and hero sculpture are lazy-loaded to keep first paint fast.
- Scrolling is handled by Lenis, with in-page anchor links (`#featured`, etc.) intercepted for a smooth glide instead of an instant jump; `prefers-reduced-motion` disables the smoothing.
- Layout has been checked down to ~360px wide phones: hero type scale, the testimonial carousel controls, and the 3D canvases all adjust at the `sm`/`md` breakpoints.
   
