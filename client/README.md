# SpendWise — Personal Finance & Expense Tracker

A full-stack MERN application built to solve a practical everyday problem: tracking personal income, expenses, and monthly cash flow in Indian Rupees (₹) with persistent cloud storage.

## Features
- **Full CRUD Operations:** Add, view, edit, and delete income and expense transactions.
- **Monthly & All-Time Summaries:** Filter transactions by month (`YYYY-MM`) or view All Time totals for Income, Expenses, and Balance.
- **Category & Type Filtering:** Filter between `All`, `Income`, and `Expense` transactions.
- **Localized INR Formatting:** Uses `Intl.NumberFormat('en-IN')` for proper Indian Rupee (`₹`) formatting.
- **Validation & Error Handling:** Client-side and server-side validation for required fields and positive amounts, with user-friendly error alerts.
- **Custom Comic / Neo-Brutalist UI:** High-contrast Blue & Red theme with grid graph-paper background, thick borders, and offset shadows.

## Technologies Used
- **Frontend:** React.js (Vite), Axios, Lucide React, Custom CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)

## Application Architecture
- `server.js` — Express server running on port `5000`, connecting to MongoDB Atlas via `MONGO_URI`.
- `client/` — React + Vite frontend running on port `5173`, using a Vite `/api` proxy during development to forward requests to the Express backend.
- `client/src/api/transactions.js` — Centralized Axios API service layer.
- `client/src/App.jsx` & `client/src/App.css` — Main dashboard state, monthly calculations, CRUD workflows, and styling.

## Setup & Installation
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/](https://github.com/)Nikhitha101/Spendwise.git
   cd Spendwise