import { useEffect, useState } from 'react';
import api from '../api';

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatWalletLabel(wallet) {
  const currency = wallet.currency_code || wallet.currency || '';
  const balance = Number(wallet.balance ?? 0).toLocaleString('id-ID');
  return `${wallet.name} (${currency} ${balance})`.trim();
}

export default function TransferModal({
  isOpen,
  onClose,
  onSuccess,
  wallets = [],
  defaultFromWalletId = '',
}) {
  const [form, setForm] = useState({
    from_wallet_id: '',
    to_wallet_id: '',
    amount: '',
    date: getTodayDate(),
    note: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      const sourceId =
        defaultFromWalletId || (wallets[0]?.id ? String(wallets[0].id) : '');
      const firstOther = wallets.find((w) => String(w.id) !== String(sourceId));
      const destId = firstOther ? String(firstOther.id) : '';

      setError('');
      setForm({
        from_wallet_id: sourceId,
        to_wallet_id: destId,
        amount: '',
        date: getTodayDate(),
        note: '',
      });
    }, 0);

    return () => clearTimeout(timer);
  }, [isOpen, defaultFromWalletId, wallets]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'from_wallet_id' && next.to_wallet_id === value) {
        const alternative = wallets.find((w) => String(w.id) !== String(value));
        next.to_wallet_id = alternative ? String(alternative.id) : '';
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.from_wallet_id || !form.to_wallet_id) {
      setError('Pilih wallet asal dan wallet tujuan.');
      return;
    }

    if (String(form.from_wallet_id) === String(form.to_wallet_id)) {
      setError('Wallet asal dan wallet tujuan tidak boleh sama.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/wallets/transfer', {
        from_wallet_id: Number(form.from_wallet_id),
        to_wallet_id: Number(form.to_wallet_id),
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
      setError(firstFieldError || data?.message || 'Gagal melakukan transfer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div className="modal-box">
        <div className="modal-header">
          <h3 className="modal-title">Transfer Money</h3>
          <button
            type="button"
            className="modal-close"
            aria-label="Close"
            disabled={submitting}
            onClick={onClose}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="error-message">{error}</div>}

            <div className="form-group">
              <label className="form-label" htmlFor="from_wallet_id">
                Source Wallet
              </label>
              <select
                id="from_wallet_id"
                name="from_wallet_id"
                className="form-control"
                value={form.from_wallet_id}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select source wallet
                </option>
                {wallets.map((w) => (
                  <option key={w.id} value={String(w.id)}>
                    {formatWalletLabel(w)}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="to_wallet_id">
                Destination Wallet
              </label>
              <select
                id="to_wallet_id"
                name="to_wallet_id"
                className="form-control"
                value={form.to_wallet_id}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select destination wallet
                </option>
                {wallets
                  .filter((w) => String(w.id) !== String(form.from_wallet_id))
                  .map((w) => (
                    <option key={w.id} value={String(w.id)}>
                      {formatWalletLabel(w)}
                    </option>
                  ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="amount">
                Amount
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                className="form-control"
                placeholder="250000"
                min="1"
                step="any"
                value={form.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="date">
                Date
              </label>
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
              <label className="form-label" htmlFor="note">
                Note (Optional)
              </label>
              <input
                type="text"
                id="note"
                name="note"
                className="form-control"
                placeholder="Transfer note..."
                value={form.note}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-outline"
              disabled={submitting}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Transferring...' : 'Transfer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}