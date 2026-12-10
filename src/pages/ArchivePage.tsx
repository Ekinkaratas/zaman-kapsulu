import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Capsule, CapsuleStatus } from '../interfaces/Capsule';
import type { CapsuleFilter } from '../interfaces/Filter';
import { useCapsules } from '../hooks/useCapsules';
import { deleteCapsule } from '../services/capsuleService';
import { getStatus } from '../utils/capsule';
import PageHeader from '../components/PageHeader';
import FilterBar from '../components/FilterBar';
import CapsuleCard from '../components/CapsuleCard';
import EmptyState from '../components/EmptyState';
import DeleteModal from '../components/DeleteModal';

const INITIAL_FILTER: CapsuleFilter = { search: '', status: 'hepsi', mood: 'hepsi', sort: 'yakin' };

// Tüm kapsülleri filtrelenebilir şekilde listeliyorum.
export default function ArchivePage() {
  const { capsules, isLoading, refresh } = useCapsules();
  const [filter, setFilter] = useState<CapsuleFilter>(INITIAL_FILTER);
  const [toDelete, setToDelete] = useState<Capsule | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const counts = useMemo(() => {
    const c: Record<CapsuleStatus | 'hepsi', number> = { hepsi: capsules.length, muhurlu: 0, hazir: 0, acildi: 0 };
    capsules.forEach((x) => (c[getStatus(x)] += 1));
    return c;
  }, [capsules]);

  const visible = useMemo(() => {
    const q = filter.search.trim().toLocaleLowerCase('tr-TR');
    const list = capsules.filter((c) => {
      if (filter.status !== 'hepsi' && getStatus(c) !== filter.status) return false;
      if (filter.mood !== 'hepsi' && c.mood !== filter.mood) return false;
      if (!q) return true;
      return [c.title, c.recipient, ...c.tags].some((f) => f.toLocaleLowerCase('tr-TR').includes(q));
    });
    return list.sort((a, b) => {
      switch (filter.sort) {
        case 'uzak':
          return b.openAt.localeCompare(a.openAt);
        case 'yeni':
          return b.createdAt.localeCompare(a.createdAt);
        case 'eski':
          return a.createdAt.localeCompare(b.createdAt);
        default:
          return a.openAt.localeCompare(b.openAt);
      }
    });
  }, [capsules, filter]);

  // Silme penceresini kapatıyorum.
  const closeModal = useCallback(() => setToDelete(null), []);

  // Onaylanan kapsülü silme servisine gönderiyorum.
  const handleConfirmDelete = async (capsule: Capsule) => {
    setIsDeleting(true);
    try {
      await deleteCapsule(capsule.id);
      await refresh();
    } finally {
      setIsDeleting(false);
      setToDelete(null);
    }
  };

  const isFiltered = JSON.stringify(filter) !== JSON.stringify(INITIAL_FILTER);

  return (
    <div className="container">
      <PageHeader
        title="Kapsüllerim"
        actions={
          <Link to="/yeni" className="btn btn-primary">
            <i className="bi bi-plus-lg me-1" />
            Yeni Kapsül
          </Link>
        }
      />

      <FilterBar value={filter} onChange={setFilter} counts={counts} />

      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : visible.length ? (
        <div className="row g-3">
          {visible.map((c) => (
            <div className="col-md-6 col-lg-4" key={c.id}>
              <CapsuleCard capsule={c} onDelete={setToDelete} />
            </div>
          ))}
        </div>
      ) : isFiltered ? (
        <EmptyState
          icon="bi-search"
          title="Sonuç bulunamadı"
          text="Arama veya filtreleri değiştirip tekrar deneyin."
          action={
            <button className="btn btn-outline-secondary" onClick={() => setFilter(INITIAL_FILTER)}>
              Filtreleri temizle
            </button>
          }
        />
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

      <DeleteModal
        capsule={toDelete}
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={closeModal}
      />
    </div>
  );
}
