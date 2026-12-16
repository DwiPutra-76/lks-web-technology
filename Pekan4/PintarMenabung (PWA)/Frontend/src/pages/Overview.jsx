import { Fragment, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import CategoryIcon from '../components/CategoryIcon';
import { formatDate, formatMoney } from '../Utils';
import AddTransactionModal from '../components/AddTransactionModal';
import AddWalletModal from '../components/AddWalletModal';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

export default function Overview() {
  const [wallets, setWallets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [showWallet, setShowWallet] = useState(false);
  const [showTx, setShowTx] = useState(false);
  const [targetDeleteTx, setTargetDeleteTx] = useState(null);

  useEffect(() => {
    document.title = 'Overview';
  }, []);

  const load = useCallback(async () => {
    const [w, t] = await Promise.all([
      api.get('/wallets'),
      api.get('/transactions', { params: { per_page: 25 } }),
    ]);
    setWallets(w.data.data.wallets);
    setTransactions(t.data.data);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Shortcut: Alt+W, Alt+N, Esc
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowWallet(false);
        setShowTx(false);
      } else if (e.altKey && e.key.toLowerCase() === 'w') {
        e.preventDefault();
        setShowWallet(true);
      } else if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setShowTx(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

//   const handleDelete = async (tx) => {
//     if (!window.confirm('Are you sure you want to delete this transaction?')) return;
//     await api.delete(`/transactions/${tx.id}`);
//     load();
//   };

  const handleConfirmDeleteTx = async () => {
  if (!targetDeleteTx) return;
  await api.delete(`/transactions/${targetDeleteTx.id}`);
  setTargetDeleteTx(null);
  await load();
};

  return (
    <main className="container">
      <section className="wallets-section">
        <div className="section-header">
          <h2 className="section-title">Balance</h2>
        </div>

        <div className="wallets-grid">
          {wallets.map((w) => (
            <Link key={w.id} to={`/wallets/${w.id}`} className="wallet-card">
              <div className="wallet-name">{w.name}</div>
              <div className="wallet-balance">{formatMoney(w.balance, w.currency)}</div>
            </Link>
          ))}

          <button type="button" className="wallet-card wallet-card-add" onClick={() => setShowWallet(true)}>
            <span className="add-icon-circle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M12 5v14" />
              </svg>
            </span>
            <span>Add Wallet <small>(Alt+W)</small></span>
          </button>
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">Recent Transactions</h2>
          <button type="button" className="btn btn-primary" onClick={() => setShowTx(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="M12 5v14" />
            </svg>
            <span>Add Transaction</span>
            <span className="kbd-hint">Alt+N</span>
          </button>
        </div>

        <div className="transactions-card">
          {transactions.map((tx, i) => {
            const type = tx.category?.type ?? tx.type;
            const isExpense = type === 'expense';
            const currency = tx.wallet?.currency;
            const showDate = i === 0 || tx.date !== transactions[i - 1].date;

            return (
              <Fragment key={tx.id}>
                {showDate && (
                  <div className="transaction-date-header">{formatDate(tx.date)}</div>
                )}
                <div className="transaction-item" onDoubleClick={() => setTargetDeleteTx(tx)}>
                  <div className="tx-left">
                    <div className={`tx-icon ${isExpense ? 'expense' : 'income'}`}>
                      <CategoryIcon name={tx.category?.icon} />
                    </div>
                    <div className="tx-info">
                      <div className="tx-category">{tx.category?.name}</div>
                      <div className="tx-meta">
                        <span className="tx-wallet-badge">{tx.wallet?.name}</span>
                        {tx.note && <span className="tx-note">— {tx.note}</span>}
                      </div>
                    </div>
                  </div>
                  <div className={`tx-amount ${isExpense ? 'expense' : 'income'}`}>
                    {isExpense ? '-' : '+'} {formatMoney(tx.amount, currency)}
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>

        <p className="helper-caption">Double-click on a transaction item to delete it.</p>
      </section>
      <AddWalletModal
        isOpen={showWallet}
        onClose={() => setShowWallet(false)}
        onSuccess={load}
      />

      <AddTransactionModal
        isOpen={showTx}
        onClose={() => setShowTx(false)}
        onSuccess={load}
        wallets={wallets}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(targetDeleteTx)}
        title="Confirm Deletion"
        message={
          targetDeleteTx?.note
            ? `Are you sure you want to delete "${targetDeleteTx.note}"? This action cannot be undone.`
            : 'Are you sure you want to delete this transaction? This action cannot be undone.'
        }
        onClose={() => setTargetDeleteTx(null)}
        onConfirm={handleConfirmDeleteTx}
      />
    </main>
  );
}