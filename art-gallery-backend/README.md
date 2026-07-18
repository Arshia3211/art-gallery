# LUMEN Gallery API

NestJS backend for the LUMEN 3D Art Gallery, backed by Supabase (Postgres).

## 1. Create the Supabase project

1. Create a project at supabase.com.
2. Open **SQL Editor** and run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Go to **Project Settings > API** and copy the **Project URL** and the **service_role** key (not the anon key — this backend needs elevated access to bypass RLS on writes).

## 2. Configure the API

```bash
cp .env.example .env
```

Fill in `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `CORS_ORIGIN` (your frontend's URL, e.g. `http://localhost:5173`).

## 3. Install and run

```bash
npm install
npm run start:dev
```

The API listens on `http://localhost:4000/api` by default.

## Endpoints

| Method | Path                     | Description                        |
|--------|--------------------------|-------------------------------------|
| GET    | /api/artworks            | List artworks, `?category=Abstract` to filter |
| GET    | /api/artworks/:id        | Get one artwork                    |
| POST   | /api/artworks            | Create an artwork                  |
| PATCH  | /api/artworks/:id        | Update an artwork                  |
| PATCH  | /api/artworks/:id/like   | Body `{ "liked": true|false }` — increments/decrements the like counter |
| DELETE | /api/artworks/:id        | Delete an artwork                  |
| GET    | /api/artists             | List artists                       |
| GET    | /api/artists/:id         | Get one artist                     |
| GET    | /api/categories          | List categories                    |
| GET    | /api/testimonials        | List testimonials                  |
| GET    | /api/faqs                | List FAQs                          |

## Notes

- The service_role key is used server-side only. RLS policies in `schema.sql` still allow public reads directly against Supabase if you ever need that, but the frontend in this project always goes through this API.
- There's no auth layer yet — every write endpoint is open. Add a guard (e.g. Supabase JWT verification or an API key check) before deploying publicly.
- `likes` is a simple shared counter, not per-user state, matching the original frontend's local-only like button.
