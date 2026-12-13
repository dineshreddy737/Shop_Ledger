# ShopLedger

ShopLedger is an Express application for billing, inventory, customer accounts, and printable invoices.

## Run locally

Install Node.js 22 or later. Extract the release ZIP, open a terminal in the extracted folder, and run:

```sh
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). The app starts with an empty ledger and creates `data/db.json` on the first save. Add products and customers in the browser to get started.

Set `PORT` to choose another port. Set `SHOPLEDGER_ADMIN_KEY` to enable the admin export endpoint.

Run the invoice tests with `node --test test/invoice.test.js`.
