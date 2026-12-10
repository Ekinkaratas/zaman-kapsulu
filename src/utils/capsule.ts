import type { Capsule, CapsuleStatus } from '../interfaces/Capsule';

const DAY = 1000 * 60 * 60 * 24;

// Kapsülün tarihine bakarak durumunu hesaplıyorum.
export function getStatus(capsule: Capsule, now = new Date()): CapsuleStatus {
  if (capsule.openedAt) return 'acildi';
  return new Date(capsule.openAt) <= now ? 'hazir' : 'muhurlu';
}

// Gömülmeden açılışa kadar geçen sürenin yüzdesini hesaplıyorum.
export function getProgress(capsule: Capsule, now = new Date()): number {
  const start = new Date(capsule.createdAt).getTime();
  const end = new Date(capsule.openAt).getTime();
  if (end <= start) return 100;
  const pct = ((now.getTime() - start) / (end - start)) * 100;
  return Math.min(100, Math.max(0, pct));
}

// Açılışa kalan süreyi okunabilir bir metne çeviriyorum.
export function getCountdown(openAt: string, now = new Date()): string {
  const diff = new Date(openAt).getTime() - now.getTime();
  if (diff <= 0) return 'Açılış zamanı geldi';

  const totalDays = Math.ceil(diff / DAY);
  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const days = (totalDays % 365) % 30;

  const parts: string[] = [];
  if (years) parts.push(`${years} yıl`);
  if (months) parts.push(`${months} ay`);
  if (!years && days) parts.push(`${days} gün`);
  return `${parts.join(' ')} kaldı`;
}

// ISO tarihi Türkçe okunur biçime çeviriyorum.
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Tarihi date input'unun beklediği YYYY-MM-DD biçimine çeviriyorum.
export function toInputDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Bugünden belirtilen yıl kadar sonrasının tarihini üretiyorum.
export function addYears(years: number, from = new Date()): string {
  const d = new Date(from);
  d.setFullYear(d.getFullYear() + years);
  return toInputDate(d);
}
