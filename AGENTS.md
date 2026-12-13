# Repository Guidelines

## Project Structure

ShopLedger is an Express application for billing, inventory, and customer accounts. `server.js` mounts the routers in `routes/` under `/api` and serves printable invoices at `/orders/:id/invoice`.

Keep HTTP request handling in `routes/` and business logic in `lib/`. For example, change price calculations in `lib/pricing.js` and invoice rendering in `lib/invoice.js`. Use `lib/store.js` for access to `data/db.json`.

The browser UI lives in `public/index.html`, `public/js/app.js`, and `public/css/style.css`. See `docs/architecture.svg` for the architecture diagram.

## Development Commands

- `npm install` installs dependencies from the repository root.
- `npm start` runs `node server.js`. Open `http://localhost:3000` or set `PORT` to override the default in `config.js`.
- `node --check lib/pricing.js` checks JavaScript syntax. Substitute the file you changed.

Express serves the frontend directly. No build step is required.

## Coding Style

Match the surrounding JavaScript. Use two-space indentation, single quotes, semicolons, and camelCase names such as `appendAudit`. Use lowercase filenames and CommonJS modules (`require`, `exports`, and `module.exports`) on the server. No formatter or linter is configured.

## Testing Guidelines

`npm test` is a placeholder that exits with an error. There is no automated suite, test naming convention, or coverage threshold.

Use a disposable project copy with sample data for write tests. The store rewrites `data/db.json` on each save. For order changes, create an order, compare its total with the printable invoice, and verify stock and customer balances. Check that an unknown order ID returns HTTP 404 from `GET /api/orders/:id`.

## Commits and Pull Requests

This checkout lacks Git history. Use short, imperative commit subjects such as `Fix coupon rounding in invoice totals`. Describe the behavior change, link relevant issues, and list manual checks and results. Include screenshots for UI or invoice changes. Exclude customer records and incidental database edits.
