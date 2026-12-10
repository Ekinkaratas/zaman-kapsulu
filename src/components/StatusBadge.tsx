import type { CapsuleStatus } from '../interfaces/Capsule';
import { STATUS_META } from '../constants/options';

// Kapsülün durumunu küçük bir etiketle gösteriyorum.
export default function StatusBadge({ status }: { status: CapsuleStatus }) {
  const meta = STATUS_META[status];
  return <span className={`badge ${meta.className}`}>{meta.label}</span>;
}
