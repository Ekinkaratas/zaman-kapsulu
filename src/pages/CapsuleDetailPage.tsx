import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Capsule } from '../interfaces/Capsule';
import { useCapsules } from '../hooks/useCapsules';
import { deleteCapsule, openCapsule } from '../services/capsuleService';
import { getMood } from '../constants/options';
import { formatDate, getCountdown, getStatus } from '../utils/capsule';
import StatusBadge from '../components/StatusBadge';
import DeleteModal from '../components/DeleteModal';
import NotFoundPage from './NotFoundPage';

// Seçilen kapsülün mesajını ve bilgilerini gösteriyorum.
export default function CapsuleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { capsules, isLoading } = useCapsules();

  const [revealed, setRevealed] = useState(false);
  const [toDelete, setToDelete] = useState<Capsule | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const closeModal = useCallback(() => setToDelete(null), []);

  const capsule = capsules.find((c) => c.id === id);
  if (!capsule) return isLoading ? null : <NotFoundPage />;

  const status = getStatus(capsule);
  const mood = getMood(capsule.mood);
  const isVisible = status === 'acildi' || revealed;

  // Zamanı gelen kapsülü açıp içeriğini gösteriyorum.
  const handleOpen = async () => {
    await openCapsule(capsule.id);
    setRevealed(true);
  };

  // Onaylanan kapsülü silip arşive dönüyorum.
  const handleConfirmDelete = async (c: Capsule) => {
    setIsDeleting(true);
    try {
      await deleteCapsule(c.id);
      navigate('/arsiv');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="container my-4">
      <Link to="/arsiv" className="btn btn-link px-0 mb-3 text-decoration-none">
        <i className="bi bi-arrow-left me-1" />
        Kapsüllerime dön
      </Link>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start gap-2">
                <h3 className="mb-1">{capsule.title}</h3>
                <StatusBadge status={isVisible ? 'acildi' : status} />
              </div>
              <p className="text-muted">Kime: {capsule.recipient}</p>
              <hr />

              {isVisible ? (
                <p className="capsule-message mb-0">{capsule.message}</p>
              ) : status === 'muhurlu' ? (
                <div className="alert alert-secondary mb-0">
                  <i className="bi bi-lock me-2" />
                  Bu kapsül <strong>{formatDate(capsule.openAt)}</strong> tarihinde açılabilir (
                  {getCountdown(capsule.openAt)}).
                </div>
              ) : (
                <div className="alert alert-warning d-flex flex-wrap justify-content-between align-items-center gap-2 mb-0">
                  <span>Açılış tarihi geldi, kapsülü açabilirsin.</span>
                  <button type="button" className="btn btn-warning btn-sm" onClick={handleOpen}>
                    Kapsülü Aç
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-header bg-white fw-semibold">Bilgiler</div>
            <ul className="list-group list-group-flush small">
              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Oluşturulma</span>
                <span>{formatDate(capsule.createdAt)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Açılış</span>
                <span>{formatDate(capsule.openAt)}</span>
              </li>
              {capsule.openedAt && (
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Açıldığı gün</span>
                  <span>{formatDate(capsule.openedAt)}</span>
                </li>
              )}
              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Ruh hali</span>
                <span>
                  <i className={`bi ${mood.icon} me-1`} />
                  {mood.label}
                </span>
              </li>
              {capsule.tags.length > 0 && (
                <li className="list-group-item">
                  {capsule.tags.map((t) => (
                    <span key={t} className="badge bg-light text-secondary border me-1">
                      #{t}
                    </span>
                  ))}
                </li>
              )}
            </ul>
            <div className="card-body d-grid gap-2">
              <Link to={`/kapsul/${capsule.id}/duzenle`} className="btn btn-outline-primary">
                Düzenle
              </Link>
              <button type="button" className="btn btn-outline-danger" onClick={() => setToDelete(capsule)}>
                Sil
              </button>
            </div>
          </div>
        </div>
      </div>

      <DeleteModal
        capsule={toDelete}
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={closeModal}
      />
    </div>
  );
}
