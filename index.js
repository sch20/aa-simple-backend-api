// Simple Express backend with PostgreSQL
// APIs:
//   1. POST /register -> {email, password}, store hashed password in "users" table
//   2. POST /login -> check email + password, return JWT if valid
//   3. GET /data -> return all rows from "app_data" table
//   4. POST /data -> insert {key, value} into "app_data"
// Environment: DATABASE_URL, JWT_SECRET
// Run on port 3000
// Also create a README.md explaining setup steps for this repo
