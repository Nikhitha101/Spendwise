# SpendWise — Personal Finance & Expense Tracker

A full-stack MERN application built to solve a practical everyday problem: tracking personal income, expenses, and monthly cash flow in Indian Rupees (₹) with persistent cloud storage.

## Features
- Full CRUD Operations: Add, view, edit, and delete income and expense transactions.
- Monthly & All-Time Summaries: Filter transactions by month (YYYY-MM) or view All Time totals for Income, Expenses, and Balance.
- Category & Type Filtering: Filter between All, Income, and Expense transactions.
- Localized INR Formatting: Uses Intl.NumberFormat('en-IN') for proper Indian Rupee (₹) formatting.
- Validation & Error Handling: Client-side and server-side validation for required fields and positive amounts, with user-friendly error alerts.
- Custom Comic / Neo-Brutalist UI: High-contrast Blue & Red theme with grid graph-paper background, thick borders, and offset shadows.

## Technologies Used
- Frontend: React.js (Vite), Axios, Lucide React, Custom CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas (Mongoose)

## Application Architecture
- server.js — Express server running on port 5000, connecting to MongoDB Atlas via MONGO_URI.
- config/, controllers/, middleware/, models/, routes/ — Backend MVC structure for transaction routes, validation, and error handling.
- client/ — React + Vite frontend running on port 5173, using a Vite /api proxy during development to forward requests to the Express backend.
- client/src/api/transactions.js — Centralized Axios API service layer.
- client/src/App.jsx & client/src/App.css — Main dashboard state, monthly calculations, CRUD workflows, and styling.

## Setup & Installation
1. Clone the repository:
   git clone https://github.com/Nikhitha101/Spendwise.git
   cd Spendwise
2. Install backend dependencies:
   npm install
3. Create a .env file in the root Spendwise/ folder (do not commit this file):
   MONGO_URI=your_mongodb_atlas_connection_string
   PORT=5000
4. Install frontend dependencies:
   cd client
   npm install

## Instructions to Run the Application
1. Start the backend (from Spendwise/):
   node server.js
2. Start the frontend (in a second terminal from Spendwise/client/):
   npm run dev
3. Open http://localhost:5173/ in your browser.

## Screenshots & Demonstration
- Dashboard: ![Spendwise Dashboard](./Screenshots/Dashboard.png)
- Monthly Filtering: ![Spendwise Monthly View](./Screenshots/Monthly.png)
(Update those two filenames if the files inside your Screenshots/ folder have different names.)

##  AI Development Experience (Code0)
Used the Code0 VS Code Extension during development to assist with scaffolding, debugging, and UI iteration, while independently verifying API responses, database persistence, edge cases, and layout behavior before committing.

Known Limitations & Verification Notes:
- Verified create, edit, and delete workflows, en-IN INR formatting, YYYY-MM monthly filtering, and MongoDB Atlas persistence across hard refreshes.
- No user authentication or multi-user isolation yet (shared workspace).
- No bulk delete or pagination yet; monthly totals are calculated client-side.

## Specific Tasks Completed with Code0
1. Backend & Atlas Wiring: Structured the Express server and MongoDB Atlas connection; independently verified CRUD endpoints and persistence after restarts.
2. API Client & Proxy Debugging: Resolved import/path mismatches and Vite /api proxy routing; independently confirmed responses in DevTools.
3. CRUD UI & INR Formatting: Built transaction forms, summary cards, and Intl.NumberFormat('en-IN') formatting; independently tested create, edit, delete, and hard-refresh flows.
4. Monthly Filtering & Comic Styling: Implemented YYYY-MM month filtering and Blue/Red comic styling; independently checked totals and responsiveness.

## Live Demo Notice

The deployed version of SpendWise runs as a **single-workspace demo** without user authentication. All visitors share the same MongoDB Atlas collection—please use sample data when testing and avoid entering sensitive personal financial details.

## Future Enhancements

- **JWT Authentication & Multi-User Support:** User signup/login with isolated per-user transaction collections (`userId` scoping).
- **Protected API Routes:** Auth middleware, password hashing (`bcryptjs`), and token refresh handling.
- **CSV / PDF Export:** Download monthly and all-time transaction reports.