# Matrimony Website — Full Stack

React JS + Core PHP REST API + MySQL

---

## Quick Start (Local Development)

### 1. Database
```sql
mysql -u root -p < database/schema.sql
```

### 2. Backend (PHP)
<!-- C:\xampp\php\php.exe -S localhost:8000 -->
Edit `backend/config/database.php` with your MySQL credentials.
```bash
cd backend
php -S localhost:8000
```

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env   # set VITE_API_URL=http://localhost:8000/api
npm run dev            # http://localhost:5173
```

### 4. Admin Panel
```bash
cd admin
npm install
npm run dev            # http://localhost:5174/admin
```

**Default Admin Credentials:**
- Email: `admin@matrimony.com`
- Password: `Admin@123`

---

## Production Build

```bash
# Build frontend
cd frontend && npm run build   # outputs: frontend/dist/

# Build admin
cd admin && npm run build      # outputs: admin/dist/
```

---

## Hostinger Deployment

```
public_html/
├── index.html         ← from frontend/dist/
├── assets/            ← from frontend/dist/assets/
├── .htaccess          ← from frontend/.htaccess
├── admin/             ← from admin/dist/  (all files)
└── backend/           ← backend/ folder (entire)
    └── uploads/       ← chmod 755
```

1. Create MySQL DB in hPanel → Databases
2. Import `database/schema.sql` via phpMyAdmin
3. Update `backend/config/database.php` with Hostinger DB credentials
4. Update `frontend/.env` VITE_API_URL and rebuild
5. Enable HTTPS via hPanel → SSL/TLS (free Let's Encrypt)

---

## API Endpoints

| Method | Endpoint | Auth |
|--------|----------|------|
| POST | /api/auth/register.php | Public |
| POST | /api/auth/login.php | Public |
| POST | /api/auth/admin-login.php | Public |
| GET/POST | /api/users/index.php | Admin |
| GET/PUT/DELETE | /api/users/single.php?id=X | Auth |
| GET/POST | /api/blogs/index.php | GET:Public, POST:Admin |
| GET | /api/blogs/by-slug.php?slug=X | Public |
| GET/PUT/DELETE | /api/blogs/single.php?id=X | Admin |
| GET/POST/PUT/DELETE | /api/categories/index.php | GET:Public, rest:Admin |
| GET/POST/PUT/DELETE | /api/castes/index.php | GET:Public, rest:Admin |
| GET | /api/castes/by-slug.php?slug=X | Public |
| GET/POST/PUT/DELETE | /api/countries/index.php | GET:Public, rest:Admin |
| GET | /api/countries/by-slug.php?slug=X | Public |
| GET/POST/PUT/DELETE | /api/pages/index.php | GET(slug):Public, rest:Admin |
| GET/POST/PUT/DELETE | /api/enquiries/index.php | POST:Public, rest:Admin |
| POST | /api/upload/image.php?folder=blogs | Admin |
| GET | /api/admin/stats.php | Admin |

---

## Project Structure

```
matrimony/
├── frontend/          React user-facing app (Vite)
├── admin/             React admin dashboard (Vite)
├── backend/           Core PHP REST API
└── database/          SQL schema
```
