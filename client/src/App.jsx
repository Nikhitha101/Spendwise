import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, X } from 'lucide-react';
import './App.css';
import {
  fetchTransactions,
  fetchSummary,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from './api/transactions';

const INITIAL_FORM = {
  title: '',
  amount: '',
  type: 'expense',
  category: 'General',
  date: new Date().toISOString().slice(0, 10),
};

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async (type = filterType) => {
    setError('');
    try {
      const params = type === 'all' ? {} : { type };
      const [txRes, sumRes] = await Promise.all([
        fetchTransactions(params),
        fetchSummary(),
      ]);
      setTransactions(txRes.data?.data ?? txRes.data ?? []);
      const sumData = sumRes.data?.data ?? sumRes.data ?? {};
      setSummary({
        totalIncome: Number(sumData.totalIncome ?? 0),
        totalExpense: Number(sumData.totalExpense ?? 0),
        balance: Number(sumData.balance ?? 0),
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load transactions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(filterType);
  }, [filterType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const numericAmount = Number(form.amount);
    if (!form.title.trim() || !Number.isFinite(numericAmount) || numericAmount < 0.01) {
      setError('Enter a valid title and an amount of at least 0.01.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      amount: numericAmount,
      type: form.type,
      category: form.category.trim() || 'General',
      date: form.date,
    };

    try {
      if (editingId) {
        await updateTransaction(editingId, payload);
        setEditingId(null);
      } else {
        await createTransaction(payload);
      }
      setForm(INITIAL_FORM);
      await loadData(filterType);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save transaction.');
    }
  };

  const handleEdit = (tx) => {
    setEditingId(tx._id);
    setForm({
      title: tx.title,
      amount: String(tx.amount),
      type: tx.type,
      category: tx.category || 'General',
      date: tx.date ? new Date(tx.date).toISOString().slice(0, 10) : INITIAL_FORM.date,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await deleteTransaction(id);
      if (editingId === id) handleCancelEdit();
      await loadData(filterType);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete transaction.');
    }
  };

  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  const getMonthKey = (dateVal) => {
  if (!dateVal) return '';
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 7);
};

const monthTransactions = selectedMonth
  ? transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth)
  : transactions;

const visibleTransactions =
  filterType === 'all'
    ? monthTransactions
    : monthTransactions.filter((tx) => tx.type === filterType);

const activeSummary = selectedMonth
  ? monthTransactions.reduce(
      (acc, tx) => {
        const amt = Number(tx.amount) || 0;
        if (tx.type === 'income') acc.totalIncome += amt;
        else acc.totalExpense += amt;
        acc.balance = acc.totalIncome - acc.totalExpense;
        return acc;
      },
      { totalIncome: 0, totalExpense: 0, balance: 0 }
    )
  : summary;
const scopeLabel = selectedMonth ? selectedMonth : 'All Time';

  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <h1>SpendWise</h1>
          <p>Personal income, expense, and balance tracker</p>
        </div>
      </header>

      <section className="summary-grid">
        <div className="card">
          <div className="summary-label">Income</div>
          <div className="summary-value income">{formatINR(activeSummary.totalIncome)}</div>
        </div>
        <div className="card">
          <div className="summary-label">Expenses</div>
          <div className="summary-value expense">{formatINR(activeSummary.totalExpense)}</div>
        </div>
        <div className="card">
          <div className="summary-label">Balance</div>
          <div className="summary-value balance">{formatINR(activeSummary.balance)}</div>
        </div>
      </section>

      {error && <div className="alert-error">{error}</div>}

      <section className="card form-card">
        <form onSubmit={handleSubmit} className="form-grid">
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="Amount (₹)"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Save' : <Plus size={16} />}
            </button>
            {editingId && (
              <button type="button" className="btn btn-ghost" onClick={handleCancelEdit} title="Cancel">
                <X size={16} />
              </button>
            )}
          </div>
        </form>
      </section>

      <div className="toolbar">
  <div className="tabs">
    {['all', 'income', 'expense'].map((tab) => (
      <button
        key={tab}
        type="button"
        onClick={() => setFilterType(tab)}
        className={`tab ${filterType === tab ? 'active' : ''}`}
      >
        {tab}
      </button>
    ))}
  </div>

  <div className="month-filter">
    <input
      type="month"
      value={selectedMonth}
      onChange={(e) => setSelectedMonth(e.target.value)}
      aria-label="Filter by month"
    />
    <button
      type="button"
      onClick={() => setSelectedMonth('')}
      className={`month-clear ${selectedMonth === '' ? 'active' : ''}`}
    >
      All Time
    </button>
  </div>
</div>

      <section className="card table-wrap">
        {loading ? (
          <p className="empty">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p className="empty">No transactions yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleTransactions.map((tx) => (
                <tr key={tx._id}>
                  <td>{tx.title}</td>
                  <td>
                    <span className="badge badge-category">{tx.category}</span>
                  </td>
                  <td>{tx.date ? new Date(tx.date).toLocaleDateString('en-IN') : ''}</td>
                  <td>
                    <span className={`badge ${tx.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td
                    style={{ textAlign: 'right' }}
                    className={tx.type === 'income' ? 'amount-income' : 'amount-expense'}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {formatINR(tx.amount)}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button type="button" className="btn-icon" onClick={() => handleEdit(tx)} aria-label="Edit">
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-icon delete"
                      onClick={() => handleDelete(tx._id)}
                      aria-label="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}