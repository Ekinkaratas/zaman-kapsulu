import type { CapsuleMood, CapsuleStatus } from './Capsule';

export interface MoodOption {
  value: CapsuleMood;
  label: string;
  icon: string;
}

export interface StatusMeta {
  label: string;
  className: string;
}

export type StatusMetaMap = Record<CapsuleStatus, StatusMeta>;
