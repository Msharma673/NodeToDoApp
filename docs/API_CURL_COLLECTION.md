# API Curl Collection

Base URL: `http://localhost:4000/api`
Mode switch: `?mode=sql` lagao agar raw SQL pool use karna ho. Default ORM.

## Project Run Command
Server boot karo: `npm run dev` (development) ya `npm start` (simple node).

## Employees
- **List (ORM)**
  ```bash
  curl http://localhost:4000/api/employees
  ```
- **List (SQL)**
  ```bash
  curl http://localhost:4000/api/employees?mode=sql
  ```
- **Get by ID**
  ```bash
  curl http://localhost:4000/api/employees/1
  ```
- **Create**
  ```bash
  curl -X POST http://localhost:4000/api/employees \
    -H "Content-Type: application/json" \
    -d '{"firstName":"Riya","lastName":"Kapoor","email":"riya.kapoor@example.com","salary":55000,"status":"active"}'
  ```
- **Update**
  ```bash
  curl -X PUT http://localhost:4000/api/employees/1?mode=sql \
    -H "Content-Type: application/json" \
    -d '{"firstName":"Riya","lastName":"Kapoor","email":"riya.kapoor@example.com","salary":60000,"status":"active"}'
  ```
- **Delete**
  ```bash
  curl -X DELETE http://localhost:4000/api/employees/1
  ```

## Customers
- **List**
  ```bash
  curl http://localhost:4000/api/customers
  ```
- **Get by ID (SQL)**
  ```bash
  curl http://localhost:4000/api/customers/1?mode=sql
  ```
- **Create**
  ```bash
  curl -X POST http://localhost:4000/api/customers \
    -H "Content-Type: application/json" \
    -d '{"name":"Nikhil","email":"nikhil@example.com","phone":"9988776655","city":"Mumbai"}'
  ```
- **Update**
  ```bash
  curl -X PUT http://localhost:4000/api/customers/2 \
    -H "Content-Type: application/json" \
    -d '{"name":"Nikhil","email":"nikhil@example.com","phone":"9988776655","city":"Pune"}'
  ```
- **Delete (SQL)**
  ```bash
  curl -X DELETE http://localhost:4000/api/customers/2?mode=sql
  ```

## Health Check
```bash
curl http://localhost:4000/api/health
```
