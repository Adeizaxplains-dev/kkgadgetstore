# Kelly & Kings Tech — Product Management Starter

A starter architecture for a public product catalogue plus a private, mobile-friendly admin dashboard.

## Scope
- Public storefront: browse/filter products and send WhatsApp enquiries.
- Admin: authenticated product create/read/update/delete, image upload, category, price, stock status and featured flag.
- MongoDB stores product records; Cloudinary stores images.
- No cart, checkout, Paystack, customer accounts, order processing or stock accounting in this phase.

## Project structure

```text
kk-system/
├── frontend/                 # React + Vite client
│   ├── public-logo.png        # supplied KK Gadget Store logo
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
└── backend/                  # Express API
    └── src/
        ├── config/
        ├── controllers/
        ├── middleware/
        ├── models/
        └── routes/
```

## Product data model

A product record contains:
- `name` — required product title
- `slug` — URL-safe unique identifier
- `category` — one of the approved store categories
- `description` — customer-facing description
- `price` — numeric NGN amount; optional if the owner prefers “Contact for price”
- `priceOnRequest` — boolean
- `images` — Cloudinary image URLs and public IDs
- `availability` — `in_stock` or `out_of_stock`
- `featured` — whether to show in featured sections
- timestamps

## Environment variables

Copy `backend/.env.example` to `backend/.env` and fill in real credentials. Never commit `.env`.

## Suggested implementation order
1. Configure backend and connect MongoDB.
2. Add admin login and protected routes.
3. Implement Cloudinary image upload.
4. Implement product CRUD and validation.
5. Build admin product form/list, designed mobile-first.
6. Connect public catalogue to `GET /api/products`.
7. Test permissions, image failures, empty catalogue and mobile layouts.

## Important deployment note
The API must use HTTPS in production. Restrict CORS to the deployed frontend origin. Use a strong admin password, hash it with bcrypt, issue short-lived JWTs, and keep JWT secrets and Cloudinary credentials only in server environment variables. Add rate limiting to login and upload endpoints.

## Admin password setup
Generate a bcrypt hash locally from a secure password, then put the hash in `ADMIN_PASSWORD_HASH` and the matching email in `ADMIN_EMAIL`. Do not store the plain password in source code or commit it. A simple one-time command after installing backend dependencies is:

```bash
node --input-type=module -e "import bcrypt from 'bcryptjs'; console.log(await bcrypt.hash('REPLACE_WITH_A_STRONG_PASSWORD', 12))"
```

Replace the example password before running it. After setting the environment variables, start the API with `npm run dev` from `backend/` and the Vite app with `npm run dev` from `frontend/`.

## Frontend environment
Create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000/api
```

For deployment, set this to the production API URL.
