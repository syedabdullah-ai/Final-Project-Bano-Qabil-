# Jazmin Collection – Bano Qabil final project

Static HTML, CSS and JavaScript textile-store coursework. Original image assets, home collection concept, navigation and page URLs are retained. This is an unofficial educational demonstration, not an operating merchant.

## Run

```sh
python -m http.server 8000
```

Open http://localhost:8000/index.html. No build or paid service is required.

The catalog uses six local sample entries and original images; prices are illustrative PKR amounts. Search, category, price, sort, wishlist and cart work locally. Product details validate IDs and quantities. Cart and wishlist survive browser refresh when storage is available. No real orders or payments.

The original FakeStore API exercise is available under **Public sample API preview** on Products. It is read-only, optional, uses safe text rendering and handles unavailable data without breaking the textile catalog. Contact creates a local draft only, never transmits a message or asks for a password.

`node --test store.test.js` runs deterministic catalog/cart regressions.
