Reviewed models/transaction.js: negative/zero amounts rejected (min 0.01); still allow NaN/Infinity and file is lowercase (transaction.js).

Explained getSummary in transactionController.js: sums raw float amounts with += then rounds once at end using toFixed(2), which can cause ±0.01 balance drift from IEEE‑754 accumulation.

Added `routes/transactionRoutes.js`, `middleware/errorHandler.js`, and `server.js` to expose `/api/transactions` (including `/summary`), normalize CastError/ValidationError responses, and connect MongoDB on startup.