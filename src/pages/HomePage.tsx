import { Link } from 'react-router-dom';
import { useCapsules } from '../hooks/useCapsules';
import { formatDate, getCountdown, getStatus } from '../utils/capsule';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';

// Ana sayfada kısa bir tanıtım ve yaklaşan kapsülleri gösteriyorum.
export default function HomePage() {
  const { capsules } = useCapsules();

  const lockedCount = capsules.filter((c) => getStatus(c) === 'muhurlu').length;
  const readyCount = capsules.filter((c) => getStatus(c) === 'hazir').length;

  const upcoming = capsules
    .filter((c) => getStatus(c) !== 'acildi')
    .sort((a, b) => a.openAt.localeCompare(b.openAt))
    .slice(0, 5);

  return (
    <div className="container">
      <div className="bg-white border rounded p-4 p-md-5 my-4">
        <h1 className="h2">Zaman Kapsülü</h1>
        <p className="text-muted mb-4">
          Gelecekteki kendine bir mektup yaz ve açılış tarihini seç. Mektup o tarihe kadar kilitli
          kalır.
        </p>
        <Link to="/yeni" className="btn btn-primary me-2">
          Yeni Kapsül Oluştur
        </Link>
        <Link to="/arsiv" className="btn btn-outline-secondary">
          Kapsüllerim
        </Link>
      </div>

      <p className="text-muted">
        Toplam <strong>{capsules.length}</strong> kapsül · <strong>{lockedCount}</strong> kilitli ·{' '}
        <strong>{readyCount}</strong> açılabilir
      </p>

      <h5 className="mb-3">Yaklaşan Açılışlar</h5>
      {upcoming.length ? (
        <div className="list-group shadow-sm">
          {upcoming.map((c) => (
            <Link
              key={c.id}
              to={`/kapsul/${c.id}`}
              className="list-group-item list-group-item-action d-flex justify-content-between align-items-center gap-3"
            >
              <div>
                <div className="fw-semibold">{c.title}</div>
                <small className="text-muted">Kime: {c.recipient}</small>
              </div>
              <div className="text-end">
                <StatusBadge status={getStatus(c)} />
                <div className="small text-muted mt-1">
                  {formatDate(c.openAt)}
                  {getStatus(c) === 'muhurlu' && ` · ${getCountdown(c.openAt)}`}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Henüz kapsül yok"
          text="İlk kapsülünü oluşturarak başlayabilirsin."
          action={
            <Link to="/yeni" className="btn btn-primary">
              Yeni Kapsül Oluştur
            </Link>
          }
        />
      )}
    </div>
  );
}
