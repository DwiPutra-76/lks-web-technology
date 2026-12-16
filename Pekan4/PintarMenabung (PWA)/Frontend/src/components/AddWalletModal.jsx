import { useEffect, useState } from 'react';
import api from '../api';

export default function AddWalletModal({ isOpen, onClose, onSuccess }) {
  const [currencies, setCurrencies] = useState([]);
  const [form, setForm] = useState({
    currency_code: '',
    name: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let active = true;

    api.get('/currencies')
      .then((res) => {
        if (!active) return;
        const rawData = res.data?.data;
        const list = Array.isArray(rawData?.[0])
          ? rawData[0]
          : rawData?.currencies ?? (Array.isArray(rawData) ? rawData : []);

        const safeList = Array.isArray(list) ? list : [];
        setCurrencies(safeList);
        setError('');
        setForm({
          currency_code: safeList[0]?.code ?? '',
          name: '',
        });
      })
      .catch(() => {
        if (!active) return;
        setCurrencies([]);
        setError('Gagal memuat daftar mata uang.');
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
const selectedCurrency = currencies.find((c) => c.code === form.currency_code);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/wallets', {
        name: form.name.trim(),
        currency_code: form.currency_code,
        currency: form.currency_code,
        ...(selectedCurrency?.id ? { currency_id: selectedCurrency.id } : {}),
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
      setError(firstFieldError || data?.message || 'Gagal menyimpan wallet.');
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
          <h3 className="modal-title">Add Wallet</h3>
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
              <label className="form-label" htmlFor="currency_code">Currency</label>
              <select
                id="currency_code"
                name="currency_code"
                className="form-control"
                value={form.currency_code}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select currency</option>
                {currencies.map((curr) => (
                  <option key={curr.id ?? curr.code} value={curr.code}>
                    {curr.code} - {curr.name} {curr.symbol ? `(${curr.symbol})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="name">Wallet Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="e.g., Holiday Savings"
                value={form.name}
                onChange={handleChange}
                required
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