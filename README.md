# Demuron website

React (Vite) frontend, core PHP backend, MySQL database.

## Requirements
Node.js 20+, PHP 8.2+ with pdo_mysql, MySQL 8.

## Setup
1. Create the database `demuron_db` (utf8mb4).
2. Import `backend/database/schema.sql`, then `backend/database/seed.sql`.
3. Copy `backend/.env.example` to `backend/.env` and fill in the database details.
4. Install the frontend: `cd frontend` then `npm install`.
5. Install the PHP libraries: `cd backend` then `composer install`.
6. Put a new `APP_KEY` in `backend/.env` (the command is in `.env.example`). It encrypts the saved mail password, so keep it the same afterwards.

An older local database needs `update_part2b.sql`, then `update_part2d.sql` , `update_part3a.sql`, `update_part3b.sql`, `update_part3c.sql`, `update_part3d.sql`, `update_part3e.sql`, `update_part3f.sql`, `update_part3g.sql`, `update_part3h.sql`, `update_part3i.sql`, `update_part4a.sql`, `update_part4b.sql`, `update_part4c.sql`, `update_part4d.sql`, `update_part5a.sql`, `update_part5b.sql` and `update_part6a.sql` (plus the header, footer and home page rows at the end of `seed.sql`), from `backend/database`.

## Run locally
Open two terminals in the project folder.

    C:\xampp\php\php.exe -S localhost:8000 -t backend backend/router.php

    npm run dev --prefix frontend

- Website: http://localhost:5173
- Admin: http://localhost:5173/admin/login

The first admin user is created by `seed.sql`. Change its password before going live.

## Settings
- Colors and fonts: `frontend/src/styles/theme.css`
- Name, logos, date and time format: `frontend/src/config/brand.js`
- Backend date and time settings: `backend/config/config.php`
- API address: `VITE_API_BASE_URL` (see `frontend/.env.example`)
