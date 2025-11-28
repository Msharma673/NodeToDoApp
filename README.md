# NodejsToDoApp (Express + MySQL)

Simple Node.js backend jo employees aur customers ke CRUD endpoints provide karta hai using **Sequelize ORM** as well as **raw SQL mysql2 pool**. Koi authentication layer nahi hai, focus sirf clean folder structure par hai (controllers, services, models, routes, middleware).

## Getting Started
1. `cp .env.example .env` and confirm DB credentials (`nodejstodo`, user `root`, pass `Macbook@1630`).
2. Create database manually: `CREATE DATABASE nodejstodo;`
3. Install dependencies: `npm install`
4. Run migrations: `npm run db:migrate`
5. (Optional) Seed starter data: `npm run db:seed`
6. Start dev server: `npm run dev`
7. Hit APIs: `GET http://localhost:4000/api/employees?mode=orm` or `?mode=sql`

## Key Scripts
- `npm run dev` – nodemon dev server
- `npm start` – production-style start
- `npm run db:migrate` / `npm run db:migrate:undo`
- `npm run db:seed` / `npm run db:seed:undo`

## Documentation
- `docs/PROJECT_OVERVIEW.md` – high level walkthrough
- `docs/API_DEVELOPMENT_GUIDE.md` – nayi API banane ka step-by-step process
- `docs/MIGRATION_AND_SEEDING_GUIDE.md` – migrations + seeds guide
- `docs/API_CURL_COLLECTION.md` – ready to use curl samples

Enjoy building! Any new entity ke liye bas guide follow karo aur CRUD ready ho jayega in minutes.