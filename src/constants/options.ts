import type { CapsuleMood } from '../interfaces/Capsule';
import type { MoodOption, StatusMetaMap } from '../interfaces/Options';

export const MOOD_OPTIONS: MoodOption[] = [
  { value: 'umutlu', label: 'Umutlu', icon: 'bi-sun' },
  { value: 'nostaljik', label: 'Nostaljik', icon: 'bi-clock-history' },
  { value: 'kararli', label: 'Kararlı', icon: 'bi-flag' },
  { value: 'merakli', label: 'Meraklı', icon: 'bi-question-circle' },
  { value: 'huzurlu', label: 'Huzurlu', icon: 'bi-cup-hot' },
];

// Ruh hali değerine karşılık gelen seçeneği buluyorum.
export function getMood(value: CapsuleMood): MoodOption {
  return MOOD_OPTIONS.find((m) => m.value === value) ?? MOOD_OPTIONS[0];
}

export const STATUS_META: StatusMetaMap = {
  muhurlu: { label: 'Kilitli', className: 'text-bg-secondary' },
  hazir: { label: 'Açılabilir', className: 'text-bg-warning' },
  acildi: { label: 'Açıldı', className: 'text-bg-success' },
};
