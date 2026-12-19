# Code0 Development Notes — SpendWise

## Summary of Code0 Usage
Used Code0 during backend review and wiring to inspect schema constraints, analyze summary calculation precision, and wire Express routes, error handling, and database startup.

## Findings & Changes
- **`models/transaction.js`:** Enforces a `0.01` minimum amount (rejecting zero and negative values). Still needs hardening against `NaN`/`Infinity`, and the filename uses lowercase (`transaction.js`).
- **`controllers/transactionController.js` (`getSummary`):** Accumulates raw float amounts with `+=` and rounds once at the end using `toFixed(2)`, which can cause `±0.01` balance drift due to IEEE-754 floating-point accumulation.
- **`routes/transactionRoutes.js`, `middleware/errorHandler.js`, & `server.js`:** Exposed `/api/transactions` (including `/summary`), normalized Mongoose `CastError` and `ValidationError` responses, and connected MongoDB Atlas on startup.

## Manual Verification
- Confirmed CRUD operations, `en-IN` INR formatting, `YYYY-MM` filtering, and MongoDB Atlas persistence across hard refreshes.
- Remaining product gaps: shared workspace (no authentication/multi-user isolation), no pagination or bulk delete, and client-side monthly totals.
