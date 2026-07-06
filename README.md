## Migrations

```bash
npm run migrate
```

## Seeders

Run seeders with:

```bash
npm run seed
```

## Run Project

Start development server:

```bash
npm run dev
```

Start production server:

```bash
npm start
```

## API Documentation

Base URL: `/api/v1`

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/send-otp`
- `POST /api/v1/auth/verify-otp`

### Orders
- `POST /api/v1/orders`
- `GET /api/v1/orders`
- `GET /api/v1/orders/:id`
- `PUT /api/v1/orders/:id`
- `DELETE /api/v1/orders/:id`

### Admin
- `GET /api/v1/admin/orders`

### Health
- `GET /health`

## Folder Structure

```
src/
├── config/
├── controllers/
├── services/
├── repositories/
├── models/
├── routes/
├── middlewares/
├── validators/
├── utils/
├── helpers/
├── constants/
├── responses/
├── database/
│   ├── migrations/
│   └── seeders/
├── app.js
└── server.js
```
