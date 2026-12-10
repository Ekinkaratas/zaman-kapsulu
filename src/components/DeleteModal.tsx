import { useEffect } from 'react';
import type { Capsule } from '../interfaces/Capsule';

interface DeleteModalProps {
  capsule: Capsule | null;
  isProcessing?: boolean;
  onConfirm: (capsule: Capsule) => void;
  onClose: () => void;
}

// Silme işleminden önce onay penceresi açıyorum.
export default function DeleteModal({ capsule, isProcessing, onConfirm, onClose }: DeleteModalProps) {
  useEffect(() => {
    if (!capsule) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('modal-open');
    };
  }, [capsule, onClose]);

  if (!capsule) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        onClick={onClose}
      >
        <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 id="delete-title" className="modal-title">
                Kapsülü sil
              </h5>
              <button type="button" className="btn-close" aria-label="Kapat" onClick={onClose} />
            </div>
            <div className="modal-body">
              <strong>“{capsule.title}”</strong> kapsülünü silmek istediğinize emin misiniz? Bu işlem
              geri alınamaz.
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Vazgeç
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={isProcessing}
                onClick={() => onConfirm(capsule)}
              >
                {isProcessing && <span className="spinner-border spinner-border-sm me-2" />}
                Sil
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}
