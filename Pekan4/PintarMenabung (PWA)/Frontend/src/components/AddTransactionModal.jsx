import { useEffect, useState } from 'react';
import api from '../api';

const getTodayDate = () => new Date().toISOString().split('T')[0];

export default function AddTransactionModal({
  isOpen,
  onClose,
  onSuccess,
  wallets = [],
  defaultWalletId,
}) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    wallet_id: '',
    category_id: '',
    amount: '',
    date: getTodayDate(),
    note: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let active = true;
    const initialWalletId = defaultWalletId ?? wallets[0]?.id ?? '';

    api.get('/categories')
      .then((res) => {
        if (!active) return;
        const rawData = res.data?.data;
        const list = Array.isArray(rawData?.[0])
          ? rawData[0]
          : rawData?.categories ?? (Array.isArray(rawData) ? rawData : []);

        const safeList = Array.isArray(list) ? list : [];
        setCategories(safeList);
        setError('');
        setForm((prev) => ({
          ...prev,
          wallet_id: initialWalletId,
          amount: '',
          date: prev.date || getTodayDate(),
          note: '',
          category_id: prev.category_id || safeList[0]?.id || '',
        }));
      })
      .catch(() => {
        if (!active) return;
        setCategories([]);
        setError('Gagal memuat daftar kategori.');
      });

    return () => {
      active = false;
    };
  }, [isOpen, defaultWalletId, wallets]);

  if (!isOpen) return null;

  const expenseCategories = categories.filter(
    (c) => (c.type || '').toLowerCase() === 'expense'
  );
  const incomeCategories = categories.filter(
    (c) => (c.type || '').toLowerCase() === 'income'
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/transactions', {
        wallet_id: Number(form.wallet_id),
        category_id: Number(form.category_id),
        amount: Number(form.amount),
        date: form.date,
        note: form.note.trim() || null,
      });

      onClose();
      if (onSuccess) {
        await onSuccess();
      }
    } catch (err) {
      const data = err.response?.data;
      const firstFieldError = data?.errors
        ? Object.values(data.errors).flat()[0]
        : null;
      setError(firstFieldError || data?.message || 'Gagal menyimpan transaksi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <div className="modal-header">
          <h3 className="modal-title">Add Transaction</h3>
          <button
            type="button"
            className="modal-close"
            aria-label="Close"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="error-message">{error}</div>}

            <div className="form-group">
              <label className="form-label" htmlFor="wallet_id">Wallet</label>
              <select
                id="wallet_id"
                name="wallet_id"
                className="form-control"
                value={form.wallet_id}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select wallet</option>
                {wallets.map((w) => {
                  const curr = w.currency ?? w.currency_code;
                  return (
                    <option key={w.id} value={w.id}>
                      {curr ? `${w.name} (${curr})` : w.name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="category_id">Category</label>
              <select
                id="category_id"
                name="category_id"
                className="form-control"
                value={form.category_id}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select category</option>
                {expenseCategories.length > 0 && (
                  <optgroup label="Expense">
                    {expenseCategories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </optgroup>
                )}
                {incomeCategories.length > 0 && (
                  <optgroup label="Income">
                    {incomeCategories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </optgroup>
                )}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="amount">Amount</label>
              <input
                type="number"
                id="amount"
                name="amount"
                className="form-control"
                placeholder="75000"
                min="1"
                value={form.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                className="form-control"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="note">Note (Optional)</label>
              <input
                type="text"
                id="note"
                name="note"
                className="form-control"
                placeholder="Add a short note..."
                value={form.note}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}