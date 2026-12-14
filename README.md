# Common Goods — Product Catalogue & Cart

A responsive shopping catalogue built with **HTML, CSS, vanilla JavaScript, and JSON**. Browse 15 sample products, search by name, combine search with category filters, sort results, and manage a cart that persists in localStorage.

## Live Demo
Live page: https://ajay202005m-alt.github.io/product-catalogue-cart/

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

## Notes

This is a front-end demo. Checkout is intentionally not connected to a payment service. Product images are loaded from Unsplash.
