# NodejsToDo MySQL Backend

Project ka goal hai ek simple CRUD-ready Express + MySQL backend banana jisme Sequelize ORM aur raw SQL pool dono options ready ho. Neeche step-by-step guide di gayi hai taki aap project ko samajh bhi paayein aur future me expand bhi kar sakein.

## Tech Stack
- **Runtime**: Node.js + Express
- **Database**: MySQL (`nodejstodo` DB, user `root`, pass `Macbook@1630`)
- **ORM**: Sequelize
- **Raw SQL**: `mysql2` pool
- **Validation**: Joi

## Folder Layout
```
src/
  config/       # env + db setup
  controllers/  # request handlers
  middleware/   # validation + error handler
  models/       # Sequelize models
  routes/       # Express routers
  services/     # Business logic (ORM + SQL modes)
  migrations/
  seeders/
docs/           # How-to guides + curl collection
```

## Quick Start
1. `cp .env.example .env` aur credentials verify karo.
2. `npm install` (already done agar repo clone kiya to skip).
3. Database create karo: `CREATE DATABASE nodejstodo;`
4. Sequelize migrations chalao: `npm run db:migrate`.
5. Optional seeds: `npm run db:seed`.
6. **Project run command**: `npm run dev` (hot reload) ya `npm start` (plain node).
7. APIs hit karo: `http://localhost:4000/api/employees?mode=orm` etc.

## Coding Flow Summary
- **Controllers** req/res handle karte hain.
- **Services** same CRUD ko ORM ya SQL dono mode me execute karte hain (query param `mode=sql`).
- **Validation middleware** body sanitize karta hai.
- **Docs** folder me sab detailed instructions mil jayengi (API banane ka process, migrations, curl samples).

Bas itna hi — ab aap aasani se new tables/additional APIs bana sakte ho bina auth/authorization ke overhead.
