import { Link } from 'react-router-dom';
import type { Capsule } from '../interfaces/Capsule';
import { getMood } from '../constants/options';
import { formatDate, getCountdown, getStatus } from '../utils/capsule';
import StatusBadge from './StatusBadge';

interface CapsuleCardProps {
  capsule: Capsule;
  onDelete?: (capsule: Capsule) => void;
}

// Tek bir kapsülü kart olarak listeliyorum.
export default function CapsuleCard({ capsule, onDelete }: CapsuleCardProps) {
  const status = getStatus(capsule);
  const mood = getMood(capsule.mood);

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h5 className="card-title mb-0">{capsule.title}</h5>
          <StatusBadge status={status} />
        </div>
        <p className="text-muted small mb-3">Kime: {capsule.recipient}</p>

        {status === 'muhurlu' ? (
          <p className="text-muted fst-italic small">
            <i className="bi bi-lock me-1" />
            Mesaj açılış tarihine kadar gizli.
          </p>
        ) : (
          <p className="card-text line-clamp-3">{capsule.message}</p>
        )}

        <ul className="list-unstyled small text-muted mb-2">
          <li>
            <i className="bi bi-calendar3 me-2" />
            {formatDate(capsule.openAt)}
            {status === 'muhurlu' && <span> ({getCountdown(capsule.openAt)})</span>}
          </li>
          <li>
            <i className={`bi ${mood.icon} me-2`} />
            {mood.label}
          </li>
        </ul>

        {capsule.tags.map((t) => (
          <span key={t} className="badge bg-light text-secondary border me-1">
            #{t}
          </span>
        ))}
      </div>

      <div className="card-footer bg-white d-flex gap-2">
        <Link to={`/kapsul/${capsule.id}`} className="btn btn-sm btn-primary">
          Görüntüle
        </Link>
        <Link to={`/kapsul/${capsule.id}/duzenle`} className="btn btn-sm btn-outline-secondary">
          Düzenle
        </Link>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger ms-auto"
          onClick={() => onDelete?.(capsule)}
        >
          Sil
        </button>
      </div>
    </div>
  );
}
