import { useState } from 'react';

export default function ConfirmDeleteModal({
  isOpen,
  title = 'Confirm Deletion',
  message = 'Are you sure you want to delete this item? This action cannot be undone.',
  onClose,
  onConfirm,
}) {
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  if (!isOpen) return null;

  const handleOk = async () => {
    setError('');
    setDeleting(true);
    try {
      if (onConfirm) {
        await onConfirm();
      }
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal menghapus item. Silakan coba lagi.'
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget && !deleting) {
          setError('');
          onClose();
        }
      }}
    >
      <div className="modal-box">
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button
            type="button"
            className="modal-close"
            aria-label="Close"
            disabled={deleting}
            onClick={() => {
              setError('');
              onClose();
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {error && <div className="error-message">{error}</div>}
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
            {message}
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline"
            disabled={deleting}
            onClick={() => {
              setError('');
              onClose();
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            disabled={deleting}
            onClick={handleOk}
          >
            {deleting ? 'Deleting...' : 'Ok'}
          </button>
        </div>
      </div>
    </div>
  );
}