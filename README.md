# Alloy website deployment

This package deploys the Alloy parking and EV charging website with a shared report form. The page is served as a static asset, and the report endpoint stores submissions in Cloudflare D1.

## Publish a temporary preview

To put up a temporary public preview without connecting the shared report database, install the development tool with `npm install` and run `npm run deploy:preview`. Reports from that preview stay in each visitor’s browser.

## Publish the complete site

1. Open this folder in a terminal and install its development tool: `npm install`.
2. Sign in to your own Cloudflare account: `npx wrangler login`.
3. Create the report database: `npm run db:create`.
4. Copy the database ID printed by Wrangler into `wrangler.jsonc`, replacing `REPLACE_WITH_CREATED_DATABASE_ID`.
5. Create the reports table: `npm run db:migrate`.
6. Preview locally with `npm run dev`, then publish with `npm run deploy`.

The website will appear at the `workers.dev` URL printed after deployment. The default project uses Cloudflare's included free tier. If its D1 daily limits are reached, new report queries pause until the limits reset; keep the account on the Free plan unless you choose to upgrade.

## Review reports

Report submissions are stored in the `reports` table in D1. Review them in the Cloudflare dashboard under the `alloy-reports` database. Do not publish the report table as a public endpoint.

## Prototype note

Parking availability, charger status, prices, and reservation behavior on the page are sample data. A live parking or EV charging provider feed still needs to be connected.
