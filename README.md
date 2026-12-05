# Alloy public demo — Render + Supabase

This bundle fixes the Render 502 (`fs.createReadStream is not a function`) and saves public reports and reservation requests in a shared Supabase database. Put these files at the repository root beside one another: `Dockerfile`, `index.html`, `package.json`, and `server.js`.

## 1. Create database tables

Create a Supabase project, open **SQL Editor**, paste `database.sql`, and run it. In **Project Settings → API Keys**, copy the Project URL and a **Secret key**. The key is server-only; never put it into `index.html`, GitHub, or a public message.

## 2. Set Render environment variables

In Render, open the Alloy service → **Environment** and add:

- `SUPABASE_URL` = your Supabase Project URL
- `SUPABASE_SECRET_KEY` = the Supabase secret key

Save changes. Render will redeploy. Keep keys in Render Environment only.

## 3. Deploy the code

Replace the repository's `Dockerfile`, `index.html`, `package.json`, and `server.js` with the files in this bundle, all at the repository root, then commit to `main`. Render should build and redeploy automatically. Open the site and submit one report; confirm the new row appears in `reports` in Supabase. A reservation click writes a request to `reservation_requests`.

## Honest prototype limits

The map, listed prices, and availability counts are sample data; no parking operator or charger status feed is connected. A saved reservation is a request record for this prototype, not a confirmed real-world booking. Connect a real operator API before treating displayed availability or a request as authoritative. The visitor's usage-history badge is stored in that visitor's browser; the shared request itself is stored in Supabase.

Free-plan notes: Render free web services can sleep and lose local file changes, so this bundle does not store data in local files. Supabase Free can pause projects after a week of low activity; its data remains and the project can be restored. See the providers' current limits before relying on it for an event.
