# ShopSphere — PERN Stack E-Commerce CCP

A mini full-stack e-commerce application developed for the BSCS Semester 5 Web Engineering Complex Computing Problem (CCP) at NUML Rawalpindi.

**Student:** Muhammad Shayan Ali  
**Roll Number:** RC-BSCS-9248442  
**Section:** 5-B  
**Instructor:** M. Emad Amjad

## Technologies

- **Frontend:** React 19, React Router DOM, Redux Toolkit, Vite
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Architecture:** PERN stack (PostgreSQL, Express, React, Node.js)

## Features

- Browse products stored in PostgreSQL
- Search products by name, description or category
- Filter by category and price range
- Sort by featured rating, price, name or newest
- Product detail page with dynamic route (`/product/:id`)
- Redux Toolkit cart with add, increase, decrease, remove and clear actions
- Cart persistence using `localStorage`
- Checkout form with frontend and backend validation
- Server-side order total calculation
- PostgreSQL transaction for order creation and stock reduction
- Loading indicators, empty states and error messages
- Order confirmation page with order items and grand total

## Project Structure

```text
Web_CCP_Shayan_Project/
├── frontend/
│   ├── src/
│   │   ├── app/store.js
│   │   ├── components/
│   │   ├── features/cart/cartSlice.js
│   │   ├── pages/
│   │   ├── services/api.js
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── database/schema.sql
│   │   ├── database/seed.sql
│   │   ├── middleware/errorHandler.js
│   │   ├── routes/products.js
│   │   ├── routes/orders.js
│   │   ├── scripts/initDb.js
│   │   ├── app.js
│   │   ├── db.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js 18 or newer
- npm
- PostgreSQL

## Database Setup

Create a PostgreSQL database named `shopsphere`:

```sql
CREATE DATABASE shopsphere;
```

Copy the backend environment example:

```bash
cd backend
cp .env.example .env
```

On Windows Command Prompt, use:

```bat
copy .env.example .env
```

Update `backend/.env` with your PostgreSQL username, password and database name:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/shopsphere
```

Install backend packages and initialize the database:

```bash
npm install
npm run db:init
```

The initialization script creates the `products`, `orders` and `order_items` tables and inserts 12 sample products if the products table is empty.

## Run Backend

```bash
cd backend
npm run dev
```

Backend API:

```text
http://localhost:5000/api
```

Health check:

```text
http://localhost:5000/api/health
```

## Run Frontend

Open a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

On Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

Frontend:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/products` | Get products with optional search/filter/sort query parameters |
| GET | `/api/products/categories` | Get distinct product categories |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/orders` | Submit checkout request and create order |
| GET | `/api/orders/:id` | Get order confirmation details |

Example product query:

```text
GET /api/products?search=mouse&category=Electronics&minPrice=1000&maxPrice=10000&sort=price_asc
```

Example checkout request:

```json
{
  "customer": {
    "name": "Muhammad Shayan Ali",
    "email": "shayan@example.com",
    "phone": "0300-1234567",
    "address": "Rawalpindi, Pakistan"
  },
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 2, "quantity": 1 }
  ]
}
```

## Redux State Structure

```js
state = {
  cart: {
    items: [
      {
        id: 1,
        name: "Wireless Mouse",
        price: 2500,
        category: "Electronics",
        emoji: "🖱️",
        stock: 24,
        quantity: 2
      }
    ]
  }
}
```

Cart actions:

- `addToCart`
- `increaseQuantity`
- `decreaseQuantity`
- `removeItem`
- `clearCart`

Selectors calculate total cart quantity and grand total.

## Verification

Frontend production build:

```bash
cd frontend
npm run build
```

Backend syntax/start check:

```bash
cd backend
npm start
```

## Notes

- Do not commit real `.env` files or database passwords to GitHub.
- The backend recalculates order totals from PostgreSQL prices instead of trusting frontend totals.
- Checkout uses a database transaction so order creation, order items and stock updates either all succeed or all roll back.
