# New API Development Playbook (ORM + Raw SQL)

Ye guide bataati hai ki naye table ya existing table ke liye API kaise banani hai, dono tareeke: **Sequelize ORM** aur **SQL pool**.

## Project Run Command
- Dev server (auto reload): `npm run dev`
- Simple start: `npm start`

## Pre-requisites
- Table ka structure decide karo (columns, constraints).
- Validation rules likho (Joi schema update).
- Decide karo ki API ko mode switch (`?mode=sql` ya default `orm`) support karna hai.

## Step-by-step (Sequelize ORM)
1. **Migration**: `src/migrations` me new migration file banao (CLI: `npx sequelize migration:generate --name create-<table>`). Columns define karo aur `npm run db:migrate` karo.
2. **Model**: `src/models` me `<table>.model.js` file create karo. `underscored: true` use karo taki snake_case columns handle ho jayein. `src/models/index.js` me import add karo.
3. **Service (ORM branch)**: `src/services/<entity>Service.js` me ORM wali functions add/update karo (`db.Model.findAll`, `create`, `update`, etc.). Plain object return karo for controllers.
4. **Validation**: `src/middleware/validation.js` me Joi schema update karo new fields ke liye.
5. **Controller + Routes**: `src/controllers` me new controller file banao ya existing update karo. `src/routes` me Express router register karo aur `routes/index.js` me `router.use('/new-entity', newRoutes)` add karo.
6. **Test via Curl**: default mode `orm` hota hai, to koi query param na do.

## Step-by-step (Raw SQL pool)
1. **Pool Ready**: `src/config/pool.js` already mysql2 pool expose karta hai.
2. **SQL Queries**: Service file ke andar hi SQL branch add karo. Example pattern:
   ```js
   if (mode === 'sql') {
     const [rows] = await pool.query('SELECT * FROM table WHERE id = ?', [id]);
     return rows[0] || null;
   }
   ```
3. **Insert/Update/Delete**: `pool.execute` use karo aur hamesha timestamps update karo (`NOW()` ya JS Date object).
4. **DTO Mapping**: SQL rows snake_case hoti hain. Helper function likho jo camelCase me convert kare taaki controller response consistent rahe.
5. **Expose Mode Switch**: Controller me `const mode = req.query.mode === 'sql' ? 'sql' : 'orm';` likhkar service call me pass karo.

## General Tips
- Validation fail hone par 400 return karo (already middleware handle karta hai agar aap `req.validatedBody` use karo).
- Services me `null` return karo jab record nahi mile; controller 404 bhejega.
- Transactions ki zarurat ho to Sequelize transaction API use karo. SQL mode ke liye `pool.getConnection()` + manual transaction use kar sakte hain.
- Har nayi API ka curl sample `docs/API_CURL_COLLECTION.md` me add karna mat bhoolo.

Follow ye flow and aap kisi bhi entity ka CRUD aur supporting endpoints minute me bana sakte ho — chahe ORM ho ya pure SQL.
