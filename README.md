# Start API (Local MySQL — No Docker)

Use **MySQL on your Mac** + optional **DBeaver**. No Docker.

**Need:** Node.js 18+, MySQL 8 running on port `3306`.

---

## 1. Create database

In **DBeaver** (or `mysql -u root -p`), run:

```sql
CREATE DATABASE IF NOT EXISTS taskflow_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Connect DBeaver with: `localhost` · `3306` · `root` · *your MySQL password*.

> Stop any **Docker MySQL** on port 3306 if local MySQL won’t connect.

---

## 2. Setup API

From the `backend` folder:

```bash
npm install
cp .env.example .env
```

Edit `.env` — set your real MySQL password and any `JWT_SECRET`:

```env
DB_PASSWORD=your_mysql_password
JWT_SECRET=any-long-random-string
```

---

## 3. Database + demo user

```bash
npm run migrate
npm run seed
```

| Demo login | |
|------------|--|
| Email | `demo@taskflow.com` |
| Password | `123456` |

---

## 4. Run

```bash
npm run dev
```

OK when you see: `Database connection established` → **http://localhost:3000**

```bash
curl http://localhost:3000/health
```

---

## Problems?

| Error | Fix |
|-------|-----|
| Access denied | `DB_PASSWORD` in `.env` = DBeaver password |
| `using password: NO` (DBeaver) | Save password in connection settings |
| Port 3000 in use | Stop other app or set `PORT=3001` in `.env` |
| Seed fails (duplicate) | Demo user exists — safe to ignore |

---