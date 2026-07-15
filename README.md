# Joy Nature Herbss

Botanical body-care marketing site for Breast Toning Lotion, Stretch Marks Cream, and V Tightening Cream.

**Stack**
- **Laravel (PHP)** — pages, lead capture, optional event tracking
- **HTML + Bootstrap 5 + custom CSS** — botanical UI/UX

## Local preview

```bash
copy .env.example .env   # if needed
php artisan key:generate
php artisan serve --host=127.0.0.1 --port=3001
```

Open http://127.0.0.1:3001

## Docker deploy

```bash
docker compose up --build -d
```

- Site: http://localhost:8080

## Routes

| URL | Purpose |
|-----|---------|
| `/` | Home |
| `/product/{slug}` | Product pages |
| `/about` | About |
| `/resources` | Care guides |
| `/faq` | FAQs |
| `/contact` | Contact |
| `POST /api/leads` | Lead capture |
| `POST /api/track` | Anonymous page analytics events |
| `/robots.txt` | Crawl rules |
| `/sitemap.xml` | XML sitemap |

## Database

SQLite at `database/natureherbs.sqlite` (tables `TrackingEvent`, `Lead`).

For Docker, ensure `.env` has a valid `APP_KEY` (`php artisan key:generate`) before `docker compose up`.
