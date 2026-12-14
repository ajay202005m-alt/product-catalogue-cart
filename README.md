# Common Goods — Product Catalogue & Cart

A responsive shopping catalogue built with **HTML, CSS, vanilla JavaScript, and JSON**. Browse 15 sample products, search by name, combine search with category filters, sort results, and manage a cart that persists in localStorage.

## Live Demo

[Open Common Goods on GitHub Pages](https://ajay202005m-alt.github.io/product-catalogue-cart/)

> If the demo is not live yet, enable GitHub Pages using the instructions below. GitHub may take a few minutes to publish the first deployment.

## Features

- **JSON-driven catalogue:** 15 sample products loaded from `products.json`.
- **Product cards:** image with descriptive alt text, name, category, price (INR), and rating.
- **Live search:** search by product name, category, or description as you type.
- **Category filter:** dynamically populated from product data.
- **Sorting:** featured order, price low-to-high, price high-to-low, and highest rating.
- **Combined controls:** search, category filter, and sorting work together.
- **Shopping cart:** add products, see total item count and subtotal, change quantities, and remove items.
- **Persistent cart:** cart contents are saved to localStorage and restored after refresh.
- **Empty state:** helpful message when no products match.
- **Responsive layout:** catalogue and cart adapt to mobile and desktop screens.

## Run locally

Because the app loads `products.json` using `fetch()`, run it from a local web server rather than opening `index.html` directly.

```bash
git clone https://github.com/ajay202005m-alt/product-catalogue-cart.git
cd product-catalogue-cart
python -m http.server 8000
```

Open http://localhost:8000.

## Deploy with GitHub Pages

1. Open [Settings → Pages](https://github.com/ajay202005m-alt/product-catalogue-cart/settings/pages) in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Click **Save** and wait for GitHub Pages to publish the site.
5. The live website URL is: https://ajay202005m-alt.github.io/product-catalogue-cart/

## Project structure

```text
product-catalogue-cart/
├── index.html
├── styles.css
├── app.js
├── products.json
└── README.md
```

## Data format

Each product in `products.json` contains:

- `id`: unique numeric identifier
- `name`: product name
- `category`: category used by the filter
- `price`: numeric price in INR
- `rating`: product rating
- `image`: image URL
- `alt`: descriptive alternative text for the image
- `description`: short product description

## Validation checklist

- [ ] Search, category filter, and sort can be used together.
- [ ] Search matches product names and categories.
- [ ] Cart count and subtotal update when quantities change.
- [ ] Removing an item updates the cart total.
- [ ] Cart remains populated after a page refresh.
- [ ] A no-match search shows a clear empty state.
- [ ] Product images include descriptive alt text.
- [ ] Layout works on phone-sized screens.

## Notes

This is a front-end demo. Checkout is intentionally not connected to a payment service. Product images are loaded from Unsplash.

## License

MIT