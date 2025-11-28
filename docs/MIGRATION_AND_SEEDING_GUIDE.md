# Migration + Seeding Guide

Is file me bataya gaya hai ki table, column aur seed data ko kaise manage karein using Sequelize CLI.

## Project Run Command
- Migration/seed ke baad API server chalane ke liye: `npm run dev`
- Production style: `npm start`

## 1. Setup Check
- `.sequelizerc` already set hai, isliye commands repo root se run karo.
- Ensure `.env` me correct DB credentials ho aur MySQL me `nodejstodo` DB bana ho.

## 2. Create / Update Tables
### New Table
1. `npx sequelize migration:generate --name create-<table-name>`
2. Generated file `src/migrations/xxxx-create-<table>.js` open karo.
3. `up` function me `queryInterface.createTable` likho; `down` me `dropTable`.
4. `npm run db:migrate`

### Add / Modify Column
1. `npx sequelize migration:generate --name add-<column>-to-<table>`
2. `up` me `addColumn` ya `changeColumn` use karo; `down` me revert karo.
3. Run `npm run db:migrate`.

### Rollbacks
- Last migration revert: `npm run db:migrate:undo`
- Sab revert: `npx sequelize db:migrate:undo:all`

## 3. Seed Data
### Create Seeder
1. `npx sequelize seed:generate --name <friendly-name>`
2. File `src/seeders/xxxx-<name>.js` edit karo.
3. `up` me `bulkInsert`, `down` me `bulkDelete` likho.

### Run / Undo Seeds
- Apply sab seeds: `npm run db:seed`
- Undo last seed: `npx sequelize db:seed:undo`
- Undo sab: `npm run db:seed:undo`

## 4. Mixed Mode Notes (ORM + Raw SQL)
- ORM models automatically pick migrations output kyunki table/column names match `underscored` config se.
- Raw SQL queries me agar naya column add kiya hai to `services/*Service.js` ke SQL parts update karo (SELECT list optional kyunki `SELECT *` hai, but INSERT/UPDATE me columns explicitly likhne padenge).

## 5. Verification Checklist
- Migration run karte hi `mysql` console me `DESCRIBE table;` se verify karo.
- Seed run hone ke baad `SELECT * FROM table;` check karo.
- Agar migration fail ho to log me SQL error dekhkar fix karo aur `db:migrate:undo` karke dobara run karo.

Itna kaafi hai — ab aap kisi bhi table/column/seed ko deterministic tarike se manage kar sakte ho.
