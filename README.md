# 📬 Contact Form Backend

> A clean, production-ready REST API for handling contact form submissions.
> Built with **Node.js**, **Express**, and **MySQL** following the **MVC architectural pattern**.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Requirements](#-requirements)
- [Packages Used](#-packages-used)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Database Setup](#-database-setup)
- [Environment Variables](#-environment-variables)
- [Installation & Running](#-installation--running)
- [API Reference](#-api-reference)
- [Response Format](#-response-format)
- [Connecting From Frontend](#-connecting-from-frontend)
- [Error Codes](#-error-codes)

---

## 🛠 Tech Stack

| Technology | Version  | Purpose                  |
|------------|----------|--------------------------|
| Node.js    | v18+     | JavaScript runtime       |
| Express.js | v4.19.2  | Web framework            |
| MySQL      | v8.0+    | Relational database      |
| npm        | v9+      | Package manager          |

---

## ✅ Requirements

Before running this project, make sure the following are installed on your system:

- **Node.js** `v18.0.0` or higher → [Download](https://nodejs.org)
- **MySQL** `v8.0` or higher → [Download](https://dev.mysql.com/downloads/)
- **npm** `v9+` (comes with Node.js automatically)
- A MySQL client tool (optional but recommended):
  - [MySQL Workbench](https://www.mysql.com/products/workbench/)
  - [TablePlus](https://tableplus.com/)
  - Or use the MySQL CLI directly

---

## 📦 Packages Used

### Dependencies (Production)

| Package     | Version   | Purpose                                                                 |
|-------------|-----------|-------------------------------------------------------------------------|
| `express`   | ^4.19.2   | Web server framework — handles routing, middleware, and HTTP requests   |
| `mysql2`    | ^3.9.7    | MySQL database driver — connects Node.js to MySQL, supports promises    |
| `dotenv`    | ^16.4.5   | Loads environment variables from `.env` file into `process.env`        |
| `cors`      | ^2.8.5    | Enables Cross-Origin Resource Sharing — allows frontend to call this API|

### DevDependencies (Development Only)

| Package    | Version  | Purpose                                                                  |
|------------|----------|--------------------------------------------------------------------------|
| `nodemon`  | ^3.1.0   | Auto-restarts the server on file changes during development              |

---

## 📁 Project Structure

```
contact-backend/
│
├── config/
│   └── db.js                   # MySQL database connection setup
│
├── controllers/
│   └── contactController.js    # Request handling & business logic
│
├── models/
│   └── contactModel.js         # Database queries & table creation
│
├── routes/
│   └── contactRoutes.js        # API route definitions
│
├── .env                        # Environment variables (never commit this)
├── .gitignore                  # Files to ignore in git
├── app.js                      # App entry point — server setup & middleware
├── package.json                # Project metadata & dependencies
└── README.md                   # Project documentation
```

### Folder Responsibilities

| Folder/File      | Layer       | Responsibility                                                          |
|------------------|-------------|-------------------------------------------------------------------------|
| `config/db.js`   | Config      | Creates and exports the MySQL database connection                       |
| `models/`        | **Model**   | All SQL queries live here — `saveContact`, `getAllContacts`             |
| `controllers/`   | **Controller** | Validates request data, calls Model, sends response back to client   |
| `routes/`        | **Router**  | Maps HTTP methods + URL paths to the correct controller function        |
| `app.js`         | Entry Point | Initializes Express, registers middleware and routes, starts the server |
| `.env`           | Config      | Stores secret config values — DB credentials, port number              |

---

## 🗄 Database Schema

### Table: `contacts`

This table is **auto-created** when the server starts for the first time. No manual SQL needed.

```sql
CREATE TABLE IF NOT EXISTS contacts (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(150)  NOT NULL,
  subject    VARCHAR(200)  NOT NULL,
  message    TEXT          NOT NULL,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);
```

### Column Details

| Column       | Type           | Constraint    | Description                              |
|--------------|----------------|---------------|------------------------------------------|
| `id`         | INT            | PRIMARY KEY, AUTO_INCREMENT | Unique ID for each message  |
| `name`       | VARCHAR(100)   | NOT NULL      | Sender's full name                       |
| `email`      | VARCHAR(150)   | NOT NULL      | Sender's email address                   |
| `subject`    | VARCHAR(200)   | NOT NULL      | Subject/topic of the message             |
| `message`    | TEXT           | NOT NULL      | Full message content                     |
| `created_at` | TIMESTAMP      | DEFAULT NOW() | Auto-set to current date & time on insert|

---

## 🗃 Database Setup

Follow these steps to set up the MySQL database:

### Step 1 — Open MySQL CLI or Workbench

```bash
mysql -u root -p
# Enter your MySQL root password when prompted
```

### Step 2 — Create the Database

```sql
CREATE DATABASE contact_db;
```

### Step 3 — Verify it was created

```sql
SHOW DATABASES;
-- You should see 'contact_db' in the list
```

### Step 4 — (Optional) Verify table after server runs

After starting the server once, verify the table was auto-created:

```sql
USE contact_db;
SHOW TABLES;
DESCRIBE contacts;
```

> **Note:** You do NOT need to create the `contacts` table manually.  
> The Model (`contactModel.js`) automatically runs `CREATE TABLE IF NOT EXISTS` when the server starts.

---

## 🔐 Environment Variables

Create a `.env` file in the root of the project. Copy the template below and fill in your values:

```env
# ── Server ────────────────────────────────
PORT=3000

# ── MySQL Database ────────────────────────
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=contact_db
```

| Variable      | Default     | Description                              |
|---------------|-------------|------------------------------------------|
| `PORT`        | `3000`      | Port on which the Express server runs    |
| `DB_HOST`     | `localhost` | MySQL server host                        |
| `DB_USER`     | `root`      | MySQL username                           |
| `DB_PASSWORD` | —           | MySQL password (required)                |
| `DB_NAME`     | `contact_db`| Name of the database to connect to       |

> ⚠️ **Never commit your `.env` file to GitHub.** Add it to `.gitignore`.

---

## 🚀 Installation & Running

### 1. Clone or extract the project

```bash
cd contact-backend
```

### 2. Install all dependencies

```bash
npm install
```

### 3. Set up the `.env` file

```bash
# Copy the template and fill in your DB credentials
cp .env .env.local   # or just edit .env directly
```

### 4. Make sure MySQL is running

```bash
# On macOS (Homebrew)
brew services start mysql

# On Ubuntu/Linux
sudo systemctl start mysql

# On Windows
# Start MySQL from Services panel or MySQL Workbench
```

### 5. Start the server

```bash
# Development mode (auto-restarts on file change)
npm run dev

# Production mode
npm start
```

### 6. Confirm server is running

You should see this in your terminal:

```
Server running on http://localhost:3000
MySQL Database connected successfully
Contacts table ready
```

---

## 📡 API Reference

**Base URL:** `http://localhost:3000`

---

### `POST /api/contact`
Submit a new contact form message.

**Request**

```
POST /api/contact
Content-Type: application/json
```

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "subject": "Project Inquiry",
  "message": "Hello, I would like to discuss a project with you."
}
```

**Validation Rules**

| Field     | Required | Rules                                     |
|-----------|----------|-------------------------------------------|
| `name`    | ✅ Yes   | Must not be empty                         |
| `email`   | ✅ Yes   | Must be a valid email format              |
| `subject` | ✅ Yes   | Must not be empty                         |
| `message` | ✅ Yes   | Must not be empty                         |

**Success Response** — `201 Created`

```json
{
  "success": true,
  "message": "Aapka message bhej diya gaya! Hum jald hi sampark karenge.",
  "contactId": 7
}
```

---

### `GET /api/contact`
Fetch all submitted contact messages. *(For admin/internal use)*

**Request**

```
GET /api/contact
```

**Success Response** — `200 OK`

```json
{
  "success": true,
  "total": 2,
  "data": [
    {
      "id": 2,
      "name": "Priya Singh",
      "email": "priya@example.com",
      "subject": "Hello",
      "message": "Just wanted to say hi!",
      "created_at": "2025-06-05T10:30:00.000Z"
    },
    {
      "id": 1,
      "name": "Rahul Sharma",
      "email": "rahul@example.com",
      "subject": "Project Inquiry",
      "message": "Hello, I would like to discuss a project.",
      "created_at": "2025-06-04T08:15:00.000Z"
    }
  ]
}
```

---

## 📤 Response Format

All API responses follow this consistent structure:

### Success
```json
{
  "success": true,
  "message": "Human-readable success message",
  "data": {}
}
```

### Error
```json
{
  "success": false,
  "message": "Human-readable error message"
}
```

---

## 🌐 Connecting From Frontend

### Using `fetch` (Vanilla JS)

```javascript
const formData = {
  name: "Rahul Sharma",
  email: "rahul@example.com",
  subject: "Hello",
  message: "This is my message"
};

fetch("http://localhost:3000/api/contact", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(formData)
})
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log("Message sent!", data);
    } else {
      console.error("Error:", data.message);
    }
  })
  .catch(err => console.error("Network error:", err));
```

### Using `axios`

```javascript
import axios from "axios";

const response = await axios.post("http://localhost:3000/api/contact", {
  name: "Rahul Sharma",
  email: "rahul@example.com",
  subject: "Hello",
  message: "This is my message"
});

console.log(response.data);
```

---

## ❌ Error Codes

| HTTP Status | Meaning               | When it occurs                                      |
|-------------|-----------------------|-----------------------------------------------------|
| `201`       | Created               | Contact message saved successfully                  |
| `200`       | OK                    | Messages fetched successfully                       |
| `400`       | Bad Request           | Missing required field or invalid email format      |
| `404`       | Not Found             | Route does not exist                                |
| `500`       | Internal Server Error | Database error or unexpected server-side crash      |

---

## 🔒 .gitignore Recommended

Create a `.gitignore` file with:

```
node_modules/
.env
```

---

> Built with ❤️ using Node.js · Express · MySQL · MVC Pattern
