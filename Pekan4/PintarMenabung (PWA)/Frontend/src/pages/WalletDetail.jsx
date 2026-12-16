// import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import api from '../api';
// import CategoryIcon from '../components/CategoryIcon';
// import AddTransactionModal from '../components/AddTransactionModal';
// import TransferModal from '../components/TransferModal';
// import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

// const MONTHS = [
//   { value: 1, label: 'January' },
//   { value: 2, label: 'February' },
//   { value: 3, label: 'March' },
//   { value: 4, label: 'April' },
//   { value: 5, label: 'May' },
//   { value: 6, label: 'June' },
//   { value: 7, label: 'July' },
//   { value: 8, label: 'August' },
//   { value: 9, label: 'September' },
//   { value: 10, label: 'October' },
//   { value: 11, label: 'November' },
//   { value: 12, label: 'December' },
// ];

// const YEARS = Array.from({ length: 16 }, (_, idx) => 2015 + idx); // 2015 - 2030

// function unwrapNestedList(resData) {
//   const raw = resData?.data;
//   if (Array.isArray(raw?.[0])) return raw[0];
//   if (Array.isArray(raw)) return raw;
//   return [];
// }

// function formatAmount(amount) {
//   return Number(amount ?? 0).toLocaleString('id-ID');
// }

// function formatDateHeader(dateStr) {
//   if (!dateStr) return '';
//   const d = new Date(`${String(dateStr).slice(0, 10)}T00:00:00`);
//   if (Number.isNaN(d.getTime())) return dateStr;
//   return d.toLocaleDateString('en-US', {
//     month: 'short',
//     day: 'numeric',
//     year: 'numeric',
//   });
// }

// function formatShortNet(amount, currency) {
//   const num = Number(amount ?? 0);
//   const abs = Math.abs(num);
//   const sign = num < 0 ? '-' : '+';
//   let formatted = formatAmount(abs);
//   if (abs >= 1_000_000_000) {
//     formatted = `${(abs / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
//   } else if (abs >= 1_000_000) {
//     formatted = `${(abs / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
//   } else if (abs >= 1_000) {
//     formatted = `${(abs / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
//   }
//   return `${sign}${currency ? `${currency} ` : ''}${formatted}`;
// }

// export default function WalletDetail() {
//   const { walletId } = useParams();
//   const navigate = useNavigate();
//   const now = new Date();

//   const [wallets, setWallets] = useState([]);
//   const [wallet, setWallet] = useState(null);
//   const [transactions, setTransactions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [pageError, setPageError] = useState('');

//   const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
//   const [selectedYear, setSelectedYear] = useState(
//     YEARS.includes(now.getFullYear()) ? now.getFullYear() : 2025
//   );

//   // Inline rename wallet
//   const [isEditingName, setIsEditingName] = useState(false);
//   const [draftName, setDraftName] = useState('');
//   const [savingName, setSavingName] = useState(false);
//   const [confirmDeleteWallet, setConfirmDeleteWallet] = useState(false);

//   // Modals & delete transaction
//   const [showAddTx, setShowAddTx] = useState(false);
//   const [showTransfer, setShowTransfer] = useState(false);
//   const [targetDeleteTx, setTargetDeleteTx] = useState(null);

//   const renameInputRef = useRef(null);

//   const applyFetchedData = (walletsRes, txRes) => {
//     const allWallets = unwrapNestedList(walletsRes.data);
//     const foundWallet =
//       allWallets.find((w) => String(w.id) === String(walletId)) ?? null;

//     const allTx = unwrapNestedList(txRes.data);
//     const walletTx = allTx.filter(
//       (tx) => String(tx.wallet_id ?? tx.wallet?.id) === String(walletId)
//     );

//     setWallets(allWallets);
//     setWallet(foundWallet);
//     setTransactions(walletTx);
//     setPageError(foundWallet ? '' : 'Wallet tidak ditemukan.');
//   };

//   const refreshWalletData = async () => {
//     try {
//       const [walletsRes, txRes] = await Promise.all([
//         api.get('/wallets'),
//         api.get('/transactions'),
//       ]);
//       applyFetchedData(walletsRes, txRes);
//     } catch (err) {
//       setPageError(
//         err.response?.data?.message || 'Gagal memuat ulang data wallet.'
//       );
//     }
//   };

//   useEffect(() => {
//     let active = true;

//     Promise.all([api.get('/wallets'), api.get('/transactions')])
//       .then(([walletsRes, txRes]) => {
//         if (!active) return;
//         applyFetchedData(walletsRes, txRes);
//       })
//       .catch((err) => {
//         if (!active) return;
//         setPageError(
//           err.response?.data?.message || 'Gagal memuat data detail wallet.'
//         );
//       })
//       .finally(() => {
//         if (active) setLoading(false);
//       });

//     return () => {
//       active = false;
//     };
//   }, [walletId]);

//   useEffect(() => {
//     if (isEditingName && renameInputRef.current) {
//       renameInputRef.current.focus();
//       renameInputRef.current.select();
//     }
//   }, [isEditingName]);

//   // Shortcut keyboard: Alt+T (Transfer), Alt+N (Add Transaction), Esc (tutup modal)
//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === 'Escape') {
//         if (targetDeleteTx) setTargetDeleteTx(null);
//         else if (confirmDeleteWallet) setConfirmDeleteWallet(false);
//         else if (showTransfer) setShowTransfer(false);
//         else if (showAddTx) setShowAddTx(false);
//         else if (isEditingName) setIsEditingName(false);
//         return;
//       }

//       if (e.altKey && !e.ctrlKey && !e.metaKey) {
//         const key = e.key.toLowerCase();
//         if (key === 't') {
//           e.preventDefault();
//           setShowTransfer(true);
//         } else if (key === 'n') {
//           e.preventDefault();
//           setShowAddTx(true);
//         }
//       }
//     };

//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, [
//     targetDeleteTx,
//     confirmDeleteWallet,
//     showTransfer,
//     showAddTx,
//     isEditingName,
//   ]);

//   const filteredTransactions = useMemo(() => {
//     return transactions.filter((tx) => {
//       if (!tx.date) return false;
//       const parts = String(tx.date).slice(0, 10).split('-');
//       if (parts.length < 2) return false;
//       const txYear = Number(parts[0]);
//       const txMonth = Number(parts[1]);
//       return txYear === Number(selectedYear) && txMonth === Number(selectedMonth);
//     });
//   }, [transactions, selectedMonth, selectedYear]);

//   const { totalIncome, totalExpense, netFlow } = useMemo(() => {
//     let income = 0;
//     let expense = 0;
//     for (const tx of filteredTransactions) {
//       const type = (tx.category?.type ?? tx.type ?? '').toLowerCase();
//       const amt = Number(tx.amount ?? 0);
//       if (type === 'income') income += amt;
//       else expense += amt;
//     }
//     return {
//       totalIncome: income,
//       totalExpense: expense,
//       netFlow: income - expense,
//     };
//   }, [filteredTransactions]);

//   const currencyCode =
//     wallet?.currency_code ||
//     wallet?.currency?.code ||
//     wallet?.currency ||
//     '';

//   // Kalkulasi SVG doughnut ring (radius 54 -> circumference ≈ 339.292)
//   const radius = 54;
//   const circumference = 2 * Math.PI * radius;
//   const totalVolume = totalIncome + totalExpense;
//   const incomeRatio = totalVolume > 0 ? totalIncome / totalVolume : 0;
//   const expenseRatio = totalVolume > 0 ? totalExpense / totalVolume : 0;
//   const incomeDash = incomeRatio * circumference;
//   const expenseDash = expenseRatio * circumference;

//   const startRename = () => {
//     if (!wallet || savingName) return;
//     setDraftName(wallet.name ?? '');
//     setIsEditingName(true);
//   };

//   const handleRenameKeyDown = async (e) => {
//     if (e.key === 'Escape') {
//       e.preventDefault();
//       setIsEditingName(false);
//       return;
//     }

//     if (e.key !== 'Enter') return;
//     e.preventDefault();

//     const trimmed = draftName.trim();
//     if (!trimmed) {
//       setIsEditingName(false);
//       setConfirmDeleteWallet(true);
//       return;
//     }

//     if (trimmed === wallet.name) {
//       setIsEditingName(false);
//       return;
//     }

//     setSavingName(true);
//     setPageError('');
//     try {
//       await api.put(`/wallets/${wallet.id}`, {
//         name: trimmed,
//         currency_code: wallet.currency_code || wallet.currency,
//         currency: wallet.currency_code || wallet.currency,
//       });
//       setIsEditingName(false);
//       await refreshWalletData();
//     } catch (err) {
//       setPageError(
//         err.response?.data?.message || 'Gagal mengubah nama wallet.'
//       );
//     } finally {
//       setSavingName(false);
//     }
//   };

//   const handleConfirmDeleteWallet = async () => {
//     if (!wallet) return;
//     await api.delete(`/wallets/${wallet.id}`);
//     setConfirmDeleteWallet(false);
//     navigate('/');
//   };

//   const handleConfirmDeleteTx = async () => {
//     if (!targetDeleteTx) return;
//     await api.delete(`/transactions/${targetDeleteTx.id}`);
//     setTargetDeleteTx(null);
//     await refreshWalletData();
//   };

//   if (loading) {
//     return (
//       <main className="container">
//         <p style={{ color: 'var(--text-muted)' }}>Loading wallet details...</p>
//       </main>
//     );
//   }

//   if (!wallet) {
//     return (
//       <main className="container">
//         <Link to="/" className="breadcrumb-back">
//           <span>Back to Overview</span>
//         </Link>
//         <div className="error-message">{pageError || 'Wallet tidak ditemukan.'}</div>
//       </main>
//     );
//   }

//   return (
//     <main className="container">
//       <Link to="/" className="breadcrumb-back">
//         <svg
//           width="16"
//           height="16"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         >
//           <path d="m12 19-7-7 7-7" />
//           <path d="M19 12H5" />
//         </svg>
//         <span>Back to Overview</span>
//       </Link>

//       {pageError && <div className="error-message">{pageError}</div>}

//       {/* Wallet Information & Actions */}
//       <div className="wallet-hero-card">
//         <div>
//           {isEditingName ? (
//             <input
//               ref={renameInputRef}
//               type="text"
//               className="inline-rename-input"
//               value={draftName}
//               disabled={savingName}
//               onChange={(e) => setDraftName(e.target.value)}
//               onKeyDown={handleRenameKeyDown}
//               onBlur={() => {
//                 if (!savingName) setIsEditingName(false);
//               }}
//             />
//           ) : (
//             <div
//               className="editable-wallet-title"
//               title="Klik untuk rename (Enter simpan; kosongkan + Enter untuk hapus)"
//               onClick={startRename}
//             >
//               <span>{wallet.name}</span>
//               <span className="edit-hint-icon">
//                 <svg
//                   width="14"
//                   height="14"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
//                   <path d="m15 5 4 4" />
//                 </svg>
//               </span>
//             </div>
//           )}

//           <div className="wallet-hero-balance">
//             {currencyCode ? `${currencyCode} ` : ''}
//             {formatAmount(wallet.balance)}
//           </div>
//         </div>

//         <div className="wallet-hero-actions">
//           <button
//             type="button"
//             className="btn btn-outline"
//             onClick={() => setShowTransfer(true)}
//           >
//             <svg
//               width="16"
//               height="16"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="m16 3 4 4-4 4" />
//               <path d="M20 7H4" />
//               <path d="m8 21-4-4 4-4" />
//               <path d="M4 17h16" />
//             </svg>
//             <span>Transfer Money</span>
//             <span className="kbd-hint">Alt+T</span>
//           </button>

//           <button
//             type="button"
//             className="btn btn-primary"
//             onClick={() => setShowAddTx(true)}
//           >
//             <svg
//               width="16"
//               height="16"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2.2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M5 12h14" />
//               <path d="M12 5v14" />
//             </svg>
//             <span>Add Transaction</span>
//             <span className="kbd-hint">Alt+N</span>
//           </button>
//         </div>
//       </div>

//       <div className="detail-grid">
//         {/* Summary Expense & Income per Month (SVG Doughnut) */}
//         <div className="chart-card">
//           <h3 className="section-title">Monthly Summary</h3>
//           <div
//             className="chart-canvas-wrapper"
//             style={{ position: 'relative', display: 'grid', placeItems: 'center' }}
//           >
//             <svg
//               width="150"
//               height="150"
//               viewBox="0 0 140 140"
//               style={{ transform: 'rotate(-90deg)' }}
//               aria-label="Monthly Income and Expense Doughnut Chart"
//             >
//               <circle
//                 cx="70"
//                 cy="70"
//                 r={radius}
//                 fill="none"
//                 stroke="#e2e8f0"
//                 strokeWidth="16"
//               />
//               {totalVolume > 0 && (
//                 <>
//                   <circle
//                     cx="70"
//                     cy="70"
//                     r={radius}
//                     fill="none"
//                     stroke="var(--income)"
//                     strokeWidth="16"
//                     strokeDasharray={`${incomeDash} ${circumference}`}
//                     strokeDashoffset="0"
//                   >
//                     <title>
//                       Income: {currencyCode ? `${currencyCode} ` : ''}
//                       {formatAmount(totalIncome)}
//                     </title>
//                   </circle>
//                   <circle
//                     cx="70"
//                     cy="70"
//                     r={radius}
//                     fill="none"
//                     stroke="var(--expense)"
//                     strokeWidth="16"
//                     strokeDasharray={`${expenseDash} ${circumference}`}
//                     strokeDashoffset={-incomeDash}
//                   >
//                     <title>
//                       Expense: {currencyCode ? `${currencyCode} ` : ''}
//                       {formatAmount(totalExpense)}
//                     </title>
//                   </circle>
//                 </>
//               )}
//             </svg>

//             <div className="doughnut-hole">
//               <span>Net Flow</span>
//               <strong style={{ color: 'var(--text-main)', fontSize: '0.85rem' }}>
//                 {formatShortNet(netFlow, currencyCode)}
//               </strong>
//             </div>
//           </div>

//           <div className="chart-bottom-legend">
//             <div className="legend-item">
//               <span
//                 className="legend-dot"
//                 style={{ background: 'var(--income)' }}
//               />
//               <span>Income</span>
//             </div>
//             <div className="legend-item">
//               <span
//                 className="legend-dot"
//                 style={{ background: 'var(--expense)' }}
//               />
//               <span>Expense</span>
//             </div>
//           </div>
//         </div>

//         {/* Wallet Transactions berdasarkan Month & Year (2015 - 2030) */}
//         <div>
//           <div className="section-header">
//             <h3 className="section-title">Transactions</h3>
//             <div className="filter-controls">
//               <select
//                 className="filter-select"
//                 aria-label="Month"
//                 value={selectedMonth}
//                 onChange={(e) => setSelectedMonth(Number(e.target.value))}
//               >
//                 {MONTHS.map((m) => (
//                   <option key={m.value} value={m.value}>
//                     {m.label}
//                   </option>
//                 ))}
//               </select>

//               <select
//                 className="filter-select"
//                 aria-label="Year"
//                 value={selectedYear}
//                 onChange={(e) => setSelectedYear(Number(e.target.value))}
//               >
//                 {YEARS.map((y) => (
//                   <option key={y} value={y}>
//                     {y}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="transactions-card">
//             {filteredTransactions.length === 0 ? (
//               <div
//                 style={{
//                   padding: '1.5rem',
//                   textAlign: 'center',
//                   color: 'var(--text-muted)',
//                   fontSize: '0.9rem',
//                 }}
//               >
//                 No transactions for this month & year.
//               </div>
//             ) : (
//               filteredTransactions.map((tx, idx) => {
//                 const txType = (
//                   tx.category?.type ??
//                   tx.type ??
//                   ''
//                 ).toLowerCase();
//                 const isExpense = txType !== 'income';
//                 const showDate =
//                   idx === 0 ||
//                   String(tx.date).slice(0, 10) !==
//                     String(filteredTransactions[idx - 1].date).slice(0, 10);

//                 return (
//                   <Fragment key={tx.id}>
//                     {showDate && (
//                       <div className="transaction-date-header">
//                         {formatDateHeader(tx.date)}
//                       </div>
//                     )}
//                     <div
//                       className="transaction-item"
//                       onDoubleClick={() => setTargetDeleteTx(tx)}
//                     >
//                       <div className="tx-left">
//                         <div
//                           className={`tx-icon ${isExpense ? 'expense' : 'income'}`}
//                         >
//                           <CategoryIcon name={tx.category?.icon} />
//                         </div>
//                         <div className="tx-info">
//                           <div className="tx-category">
//                             {tx.category?.name || 'Uncategorized'}
//                           </div>
//                           <div className="tx-meta">
//                             <span className="tx-wallet-badge">
//                               {wallet.name}
//                             </span>
//                             {tx.note && (
//                               <span className="tx-note">— {tx.note}</span>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                       <div
//                         className={`tx-amount ${isExpense ? 'expense' : 'income'}`}
//                       >
//                         {isExpense ? '-' : '+'}{' '}
//                         {currencyCode ? `${currencyCode} ` : ''}
//                         {formatAmount(tx.amount)}
//                       </div>
//                     </div>
//                   </Fragment>
//                 );
//               })
//             )}
//           </div>
//         </div>
//       </div>

//       <AddTransactionModal
//         isOpen={showAddTx}
//         onClose={() => setShowAddTx(false)}
//         onSuccess={refreshWalletData}
//         wallets={wallets}
//         defaultWalletId={wallet.id}
//       />

//       <TransferModal
//         isOpen={showTransfer}
//         onClose={() => setShowTransfer(false)}
//         onSuccess={refreshWalletData}
//         wallets={wallets}
//         defaultFromWalletId={wallet.id}
//       />

//       <ConfirmDeleteModal
//         isOpen={Boolean(targetDeleteTx)}
//         title="Confirm Deletion"
//         message={
//           targetDeleteTx?.note
//             ? `Are you sure you want to delete "${targetDeleteTx.note}"? This action cannot be undone.`
//             : 'Are you sure you want to delete this transaction? This action cannot be undone.'
//         }
//         onClose={() => setTargetDeleteTx(null)}
//         onConfirm={handleConfirmDeleteTx}
//       />

//       <ConfirmDeleteModal
//         isOpen={confirmDeleteWallet}
//         title="Delete Wallet"
//         message={`Wallet "${wallet.name}" dikosongkan. Hapus wallet ini secara permanen?`}
//         onClose={() => setConfirmDeleteWallet(false)}
//         onConfirm={handleConfirmDeleteWallet}
//       />
//     </main>
//   );
// }