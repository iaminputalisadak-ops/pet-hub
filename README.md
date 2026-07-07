# Pet Hub Online

A full-stack pet supplies affiliate website built with **React.js**, **PHP**, and **MySQL** — inspired by [PetHub Online](https://pethubonline.com/).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite + React Router |
| Backend | PHP 8+ REST API |
| Database | MySQL 8 |
| Styling | Custom CSS (PetHub-inspired design) |

## Project Structure

```
pet-hub/
├── frontend/          # React SPA
│   ├── src/
│   │   ├── api/       # API client
│   │   ├── components/
│   │   └── pages/
├── backend/           # PHP REST API
│   ├── api/
│   └── config/
├── database/
│   ├── schema.sql     # Database tables
│   └── seed.sql       # Sample data
└── README.md
```

## Features

- Homepage with category grids, featured products, blog posts, FAQs
- Category pages (Dog, Cat, Fish, Small Pet supplies)
- Blog / pet guides with individual post pages
- Contact form
- Newsletter subscription
- Amazon affiliate product cards
- Mobile-responsive navigation with dropdown menus
- RESTful PHP API with MySQL

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [PHP](https://www.php.net/) 8.0+ with PDO MySQL extension
- [MySQL](https://www.mysql.com/) 8.0+ (or MariaDB / XAMPP / WAMP)

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/iaminputalisadak-ops/pet-hub.git
cd pet-hub
```

### 2. Set up the database

Open MySQL and run:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

Or import both files via phpMyAdmin.

### 3. Configure the backend

Copy the environment file and update your database credentials:

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=pet_hub
DB_USER=root
DB_PASS=your_password
```

Also update `backend/config/database.php` if not using environment variables.

### 4. Start the PHP API server

```bash
cd backend
php -S localhost:8000 router.php
```

The API will be available at `http://localhost:8000/api/`.

**Alternative:** Use Apache/XAMPP and point the document root to the `backend/` folder (`.htaccess` included).

### 5. Start the React frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | List all categories |
| GET | `/api/categories?parent_only=1` | Main categories only |
| GET | `/api/categories/{slug}` | Category with subcategories & products |
| GET | `/api/posts` | List blog posts / guides |
| GET | `/api/posts/{slug}` | Single post |
| GET | `/api/products?featured=1` | Featured products |
| GET | `/api/faqs?page=home` | FAQ items |
| POST | `/api/newsletter/subscribe` | Subscribe email |
| POST | `/api/contact` | Submit contact form |

## Production Build

```bash
cd frontend
npm run build
```

Deploy the `frontend/dist/` folder to your web server (Netlify, Vercel, or static hosting).

Deploy the `backend/` folder to a PHP-enabled server (shared hosting, VPS, or cPanel).

Update `VITE_API_URL` in frontend `.env` to your production API URL before building.

## Deployment Options

| Frontend | Backend + DB |
|----------|-------------|
| Vercel / Netlify | Shared PHP hosting (Hostinger, SiteGround) |
| Cloudflare Pages | VPS with Nginx + PHP-FPM + MySQL |
| Same VPS as backend | XAMPP / cPanel |

## License

MIT
