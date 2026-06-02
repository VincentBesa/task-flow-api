# TaskFlow — Backend API

> RESTful API for the TaskFlow task management application, built with Node.js, Express, and MySQL.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js >= 18.x |
| Framework | Express 4 |
| Database | MySQL 8 |
| ORM | Sequelize 6 |
| Auth | JWT (jsonwebtoken) + bcrypt |
| Validation | Joi |
| Testing | Jest + Supertest |
| Dev Tools | Nodemon, ESLint |

---

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js         # Sequelize connection config
│   │   └── app.js              # Express app setup
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   ├── middlewares/
│   │   ├── authenticate.js     # JWT verification middleware
│   │   ├── validate.js         # Joi schema validation middleware
│   │   └── errorHandler.js     # Global error handler
│   ├── models/
│   │   ├── index.js            # Sequelize model loader
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── index.js            # Route aggregator
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   ├── services/
│   │   ├── authService.js
│   │   └── taskService.js
│   ├── validations/
│   │   ├── authValidation.js
│   │   └── taskValidation.js
│   └── server.js               # Entry point
├── tests/
│   ├── integration/
│   │   ├── auth.test.js
│   │   └── tasks.test.js
│   └── unit/
│       ├── authService.test.js
│       └── taskService.test.js
├── migrations/                 # Sequelize migrations
│   ├── 20240101000001-create-users.js
│   └── 20240101000002-create-tasks.js
├── seeders/
│   └── 20240101000001-demo-user.js
├── .env.example
├── .eslintrc.js
├── jest.config.js
└── package.json
```

---

## Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **MySQL** >= 8.0 running locally or via Docker

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env`:

```env
# App
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=taskflow_db
DB_USER=root
DB_PASSWORD=your_mysql_password

# JWT
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRES_IN=24h
```

### 4. Set up the MySQL database

#### Option A — Using the MySQL CLI

```bash
mysql -u root -p
```

```sql
CREATE DATABASE taskflow_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

#### Option B — Using Docker (no local MySQL needed)

```bash
docker run --name taskflow-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=taskflow_db \
  -p 3306:3306 \
  -d mysql:8
```

Update `.env` to match the Docker credentials.

### 5. Run database migrations

```bash
npm run migrate
```

### 6. (Optional) Seed demo data

```bash
npm run seed
```

This creates a demo user:
- **Email:** `demo@taskflow.com`
- **Password:** `Demo1234!`

### 7. Start the development server

```bash
npm run dev
```

The API will be available at **http://localhost:3000**

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start with Nodemon (auto-reload) |
| `npm start` | Start in production mode |
| `npm test` | Run all tests with Jest |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Tests with coverage report |
| `npm run migrate` | Run Sequelize migrations |
| `npm run migrate:undo` | Undo last migration |
| `npm run seed` | Seed the database |
| `npm run lint` | Lint with ESLint |

---

## API Endpoints

### Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| POST | `/api/auth/logout` | Yes | Invalidate session |
| GET | `/api/auth/me` | Yes | Get current user info |

### Tasks

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/tasks` | Yes | List all tasks for user |
| POST | `/api/tasks` | Yes | Create a new task |
| GET | `/api/tasks/:id` | Yes | Get a single task |
| PATCH | `/api/tasks/:id` | Yes | Update task fields |
| DELETE | `/api/tasks/:id` | Yes | Delete a task |
| PATCH | `/api/tasks/:id/status` | Yes | Move task to new status |

### Users

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/users/profile` | Yes | Get user profile |
| PATCH | `/api/users/profile` | Yes | Update profile info |
| PATCH | `/api/users/password` | Yes | Change password |

---

## Request & Response Examples

### POST `/api/auth/login`

**Request:**
```json
{
  "email": "demo@taskflow.com",
  "password": "Demo1234!"
}
```

**Response `200`:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "Demo User",
      "email": "demo@taskflow.com"
    }
  }
}
```

---

### POST `/api/tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "Implement login page",
  "description": "Build the Vue login view with validation",
  "priority": "high",
  "status": "todo",
  "due_date": "2024-12-31"
}
```

**Response `201`:**
```json
{
  "success": true,
  "data": {
    "id": 42,
    "title": "Implement login page",
    "description": "Build the Vue login view with validation",
    "priority": "high",
    "status": "todo",
    "due_date": "2024-12-31T00:00:00.000Z",
    "user_id": 1,
    "created_at": "2024-06-01T10:00:00.000Z",
    "updated_at": "2024-06-01T10:00:00.000Z"
  }
}
```

---

## Database Schema

### `users`

| Column | Type | Notes |
|---|---|---|
| id | INT (PK, AI) | |
| name | VARCHAR(100) | |
| email | VARCHAR(150) | UNIQUE |
| password_hash | VARCHAR(255) | bcrypt |
| created_at | DATETIME | |
| updated_at | DATETIME | |

### `tasks`

| Column | Type | Notes |
|---|---|---|
| id | INT (PK, AI) | |
| user_id | INT (FK → users.id) | |
| title | VARCHAR(200) | |
| description | TEXT | nullable |
| status | ENUM | `todo`, `in_progress`, `done` |
| priority | ENUM | `low`, `medium`, `high` |
| due_date | DATE | nullable |
| created_at | DATETIME | |
| updated_at | DATETIME | |

---

## Authentication

The API uses **JWT Bearer tokens**.

1. Client calls `POST /api/auth/login` and receives a token.
2. All protected routes require the header:
   ```
   Authorization: Bearer <token>
   ```
3. The `authenticate` middleware verifies the token and attaches `req.user` to the request.
4. Tokens expire after `JWT_EXPIRES_IN` (default 24 hours).

---

## Running Tests

```bash
# Run all tests
npm test

# Unit tests only
npm test -- tests/unit

# Integration tests only
npm test -- tests/integration

# With coverage report
npm run test:coverage
```

> **Note:** Integration tests use a separate test database. Set `DB_NAME_TEST` in `.env` (defaults to `taskflow_db_test`) and ensure it exists before running integration tests.

---

## Error Response Format

All errors follow this shape:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "title is required"
  }
}
```

Common HTTP status codes used:

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized (missing or invalid token) |
| 403 | Forbidden (resource belongs to another user) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Code Standards

- **ES Modules** (`import`/`export`) throughout
- Controllers are thin — business logic lives in services
- All inputs validated with **Joi** schemas before reaching controllers
- **async/await** with centralized error handling via `errorHandler` middleware
- ESLint enforces Airbnb style guide
- No raw SQL — all DB access via Sequelize models/services

---

## Production Deployment

1. Set `NODE_ENV=production` in environment
2. Set a strong `JWT_SECRET`
3. Run migrations: `npm run migrate`
4. Start: `npm start`

For process management use **PM2**:

```bash
npm install -g pm2
pm2 start src/server.js --name taskflow-api
pm2 save
```

---

## Environment Variables Reference

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Server port |
| `NODE_ENV` | `development` | `development` / `production` / `test` |
| `DB_HOST` | `localhost` | MySQL host |
| `DB_PORT` | `3306` | MySQL port |
| `DB_NAME` | `taskflow_db` | Database name |
| `DB_NAME_TEST` | `taskflow_db_test` | Test database name |
| `DB_USER` | `root` | MySQL user |
| `DB_PASSWORD` | — | MySQL password |
| `JWT_SECRET` | — | **Required.** Secret for signing tokens |
| `JWT_EXPIRES_IN` | `24h` | Token expiry duration |

---

## License

MIT
