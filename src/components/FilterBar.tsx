import type { CapsuleFilter, CapsuleSort } from '../interfaces/Filter';
import type { CapsuleMood, CapsuleStatus } from '../interfaces/Capsule';
import { MOOD_OPTIONS, STATUS_META } from '../constants/options';

interface FilterBarProps {
  value: CapsuleFilter;
  onChange: (next: CapsuleFilter) => void;
  counts: Record<CapsuleStatus | 'hepsi', number>;
}

// Arşivdeki arama, filtre ve sıralama alanlarını gösteriyorum.
export default function FilterBar({ value, onChange, counts }: FilterBarProps) {
  // Filtrenin tek bir alanını değiştirip üst bileşene bildiriyorum.
  const set = <K extends keyof CapsuleFilter>(key: K, v: CapsuleFilter[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="row g-2 mb-4">
      <div className="col-12 col-lg-4">
        <input
          type="search"
          className="form-control"
          placeholder="Başlık, alıcı veya etiket ara"
          value={value.search}
          onChange={(e) => set('search', e.target.value)}
          aria-label="Kapsül ara"
        />
      </div>
      <div className="col-12 col-sm-4 col-lg-3">
        <select
          className="form-select"
          value={value.status}
          onChange={(e) => set('status', e.target.value as CapsuleStatus | 'hepsi')}
          aria-label="Duruma göre filtrele"
        >
          <option value="hepsi">Tüm durumlar ({counts.hepsi})</option>
          <option value="muhurlu">{STATUS_META.muhurlu.label} ({counts.muhurlu})</option>
          <option value="hazir">{STATUS_META.hazir.label} ({counts.hazir})</option>
          <option value="acildi">{STATUS_META.acildi.label} ({counts.acildi})</option>
        </select>
      </div>
      <div className="col-6 col-sm-4 col-lg-2">
        <select
          className="form-select"
          value={value.mood}
          onChange={(e) => set('mood', e.target.value as CapsuleMood | 'hepsi')}
          aria-label="Ruh haline göre filtrele"
        >
          <option value="hepsi">Tüm ruh halleri</option>
          {MOOD_OPTIONS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div className="col-6 col-sm-4 col-lg-3">
        <select
          className="form-select"
          value={value.sort}
          onChange={(e) => set('sort', e.target.value as CapsuleSort)}
          aria-label="Sırala"
        >
          <option value="yakin">Açılışı en yakın</option>
          <option value="uzak">Açılışı en uzak</option>
          <option value="yeni">En yeni eklenen</option>
          <option value="eski">En eski eklenen</option>
        </select>
      </div>
    </div>
  );
}
