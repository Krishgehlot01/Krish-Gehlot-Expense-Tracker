# Expense Tracker (MERN Stack)

A full-stack **Expense Tracker** web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) and **Bootstrap 5**. It lets users record daily income and expenses, view real-time totals and remaining balance, and filter transactions by date range and type.

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat-square&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

---

## Features

- **Add Transactions:** Record income and expense entries with title, amount (`₹`), category, date, and optional note.
- **Edit & Delete (Full CRUD):** Update any transaction inline via a pre-filled form or remove it with confirmation.
- **Live Summary Cards:** Automatically calculates **Total Income**, **Total Expense**, and **Remaining Balance** in Indian Rupee (`en-IN`) format.
- **Date & Type Filtering:** Filter records by **From Date**, **To Date**, and **Type** (`All` / `Income` / `Expense`) with a quick Clear button.
- **Form Validation & Feedback:** Client-side and server-side validation with clear success/error alerts.
- **MongoDB Persistence:** All transactions are stored in MongoDB and can be inspected directly in **MongoDB Compass**.
- **Responsive UI:** Built with Bootstrap 5 grid, cards, tables, badges, and Bootstrap Icons.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+), Bootstrap 5, Bootstrap Icons, React.js (Vite), Fetch API |
| **Backend** | Node.js, Express.js, CORS, dotenv |
| **Database** | MongoDB, Mongoose, MongoDB Compass |

---

## Project Structure

```text
Krish-Gehlot-Expense-Tracker/
├── backend/
│   ├── models/
│   │   └── Transaction.js          # Mongoose schema for transactions
│   ├── routes/
│   │   └── transactionRoutes.js    # REST API CRUD & filter routes
│   ├── .env.example                # Environment variable template
│   ├── package.json
│   ├── seed.js                     # Optional script to insert sample data
│   └── server.js                   # Express app & MongoDB connection
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── SummaryCards.jsx
│   │   │   ├── TransactionForm.jsx
│   │   │   └── TransactionList.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js              # Vite dev server & API proxy
├── .gitignore
├── LICENSE
└── README.md
```

---

## Database Schema (`transactions`)

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | String | Yes | Short description (e.g., `Internship Stipend`, `Lunch`) |
| `amount` | Number | Yes | Positive transaction amount (`min: 0.01`) |
| `type` | String | Yes | `"income"` or `"expense"` |
| `category` | String | Yes | Category label (default: `"Other"`) |
| `date` | String | Yes | Date stored in `YYYY-MM-DD` format for clean range filtering |
| `note` | String | No | Optional additional note |
| `createdAt` / `updatedAt` | Date | Auto | Managed automatically by Mongoose timestamps |

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check endpoint |
| `GET` | `/api/transactions` | Fetch all transactions (supports `?fromDate=`, `?toDate=`, `?type=`) |
| `POST` | `/api/transactions` | Create a new transaction |
| `PUT` | `/api/transactions/:id` | Update an existing transaction by ID |
| `DELETE` | `/api/transactions/:id` | Delete a transaction by ID |

---

## Getting Started (Local Setup)

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (or a MongoDB Atlas URI)
- [MongoDB Compass](https://www.mongodb.com/products/compass) *(optional, for viewing data visually)*

### 1. Clone the Repository
```bash
git clone https://github.com/Krishgehlot01/Krish-Gehlot-Expense-Tracker.git
cd Krish-Gehlot-Expense-Tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/` (you can copy `backend/.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/krish_expense_tracker
```
*(Optional)* Seed 6 sample transactions into MongoDB:
```bash
npm run seed
```
Start the backend server:
```bash
npm run dev
```
Backend runs at: `http://localhost:5000`

### 3. Frontend Setup (New Terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: `http://localhost:5173`

> Note: Vite is configured in `frontend/vite.config.js` to proxy `/api` requests to `http://localhost:5000`.

### 4. Inspect Data in MongoDB Compass
1. Open **MongoDB Compass** and connect to `mongodb://127.0.0.1:27017`.
2. Refresh databases and open **`krish_expense_tracker` → `transactions`**.

---

## Future Improvements
- [ ] User authentication (Signup / Login) so each user has private records
- [ ] Monthly expense breakdown charts
- [ ] Export transactions to CSV / PDF
- [ ] Cloud deployment (MongoDB Atlas + Render + Vercel)

---

## Author

**Krish Gehlot**  
Email: gehlotkrish03@gmail.com  
Built as part of my MERN Stack Development Internship.

## License

This project is licensed under the [MIT License](./LICENSE).
