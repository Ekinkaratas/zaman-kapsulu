import type { CapsuleMood, CapsuleStatus } from './Capsule';

export type CapsuleSort = 'yakin' | 'uzak' | 'yeni' | 'eski';

export interface CapsuleFilter {
  search: string;
  status: CapsuleStatus | 'hepsi';
  mood: CapsuleMood | 'hepsi';
  sort: CapsuleSort;
}
