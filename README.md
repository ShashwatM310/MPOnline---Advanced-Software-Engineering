# Course Management Dashboard

A simple admin dashboard to view students, assign course titles and mark courses as completed. Built with Node.js, Express, MySQL and plain JavaScript.

---

## What this project does

- Admin logs in with a username and password
- Dashboard shows a table of students and their assigned courses
- Admin can change a course's title or mark it as Pending/Completed
- All changes are saved to a MySQL database

---

## Tech used

- **Frontend:** HTML, CSS, JavaScript (no framework)
- **Backend:** Node.js + Express
- **Database:** MySQL

---

## Folder structure

```
MPONLINE_SOFTWARE_DEV
├── index.html          → main page (login + dashboard)
├── style.css           → page styling
├── script.js           → frontend logic (login, fetch data, update courses)
├── server.js           → backend API (talks to MySQL)
├── init.sql            → database setup file (tables + sample data)
├── package.json
└── package-lock.json
```

---

## How to run this on your computer

### 1. Install requirements
- Install **Node.js** (if not already installed): https://nodejs.org
- Install **MySQL Server**: https://dev.mysql.com/downloads/installer/
  - During setup, set the root password to `123456` (or update `server.js` if you use a different password)

### 2. Set up the database
Open a terminal in this project folder and run:
```
mysql -u root -p < init.sql
```

Enter your MySQL root password when asked. This creates the database, tables and some sample data.

> **Note (PowerShell users):** the `<` symbol doesn't work in PowerShell. Use this instead:
> ```
> get-content init.sql | mysql -u root -p
> ```

### 3. Install backend dependencies
```
npm install
```

### 4. Start the server
```
node server.js
```

You should see:
```
Connected to MySQL database.
Server running on http://localhost:3000
```

### 5. Open the app
Go to `http://localhost:3000` in your browser.

---

## Default login

| Username | Password |
|----------|----------|
| MPOnline | 12345678 |

You can change this directly in the database:
```
mysql -u root -p -e "USE course_management_db; UPDATE admins SET username='newuser', password='newpass' WHERE username='MPOnline';"
```
Also update the same values in `init.sql` so they stay consistent if you rebuild the database later.

---

## Database structure

- **students** — id, name
- **course_titles** — id, title (e.g. Differential Equations, Cloud Computing, DSA, etc.)
- **courses** — id, stud_id (FK → students), title_id (FK → course_titles), completed (boolean)
- **admins** — id, username, password

---

## Known limitations (read before extending this project)

- **Passwords are stored in plain text.** Fine for local practice, not safe for any real deployment.
- **Login state uses `localStorage`, not real sessions.** Once logged in, the browser remembers it indefinitely, even after closing the tab. Anyone with browser access to that same device stays logged in until Logout is clicked.
- **This cannot be deployed on Netlify as-is.** Netlify only hosts static files — it cannot run the Node.js server or the MySQL database. Deploying this live requires separate hosts for the database (e.g. Railway, Aiven) and backend (e.g. Render), plus Netlify only for the frontend files.

---

## Resetting the database

If you want to wipe and rebuild everything from scratch, just re-run:
```
mysql -u root -p < init.sql
```
Existing rows with matching IDs will be updated, not duplicated.