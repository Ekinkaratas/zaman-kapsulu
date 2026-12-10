import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CapsuleFormData, CapsuleMood } from '../interfaces/Capsule';
import { MOOD_OPTIONS } from '../constants/options';
import { toInputDate } from '../utils/capsule';

type FormErrors = Partial<Record<keyof CapsuleFormData, string>>;

const EMPTY_FORM: CapsuleFormData = {
  title: '',
  recipient: 'Gelecekteki Ben',
  message: '',
  mood: 'umutlu',
  tags: [],
  openAt: '',
};

interface CapsuleFormProps {
  initialData?: CapsuleFormData;
  submitLabel: string;
  isSubmitting?: boolean;
  onSubmit: (data: CapsuleFormData) => void;
  onCancel: () => void;
}

// Ekleme ve güncelleme için ortak kapsül formunu gösteriyorum.
export default function CapsuleForm({
  initialData,
  submitLabel,
  isSubmitting,
  onSubmit,
  onCancel,
}: CapsuleFormProps) {
  const [form, setForm] = useState<CapsuleFormData>(initialData ?? EMPTY_FORM);
  const [tagText, setTagText] = useState((initialData?.tags ?? []).join(', '));
  const [errors, setErrors] = useState<FormErrors>({});

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = toInputDate(tomorrow);

  // Formdaki tek bir alanı güncelleyip hatasını temizliyorum.
  const update = <K extends keyof CapsuleFormData>(key: K, value: CapsuleFormData[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // Form alanlarını kontrol edip hataları döndürüyorum.
  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.title.trim()) next.title = 'Başlık boş bırakılamaz.';
    if (!form.recipient.trim()) next.recipient = 'Alıcı boş bırakılamaz.';
    if (form.message.trim().length < 10) next.message = 'Mesaj en az 10 karakter olmalı.';
    if (!form.openAt) next.openAt = 'Açılış tarihi seçin.';
    else if (form.openAt < minDate) next.openAt = 'Açılış tarihi ileri bir tarih olmalı.';
    return next;
  };

  // Form geçerliyse veriyi üst bileşene gönderiyorum.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    const tags = tagText
      .split(',')
      .map((t) => t.trim().toLocaleLowerCase('tr-TR'))
      .filter(Boolean);

    onSubmit({ ...form, title: form.title.trim(), recipient: form.recipient.trim(), tags });
  };

  // Hatalı alana Bootstrap'in is-invalid sınıfını veriyorum.
  const invalid = (key: keyof CapsuleFormData) => (errors[key] ? 'is-invalid' : '');

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <form className="card shadow-sm" onSubmit={handleSubmit} noValidate>
          <div className="card-body p-4">
            <div className="mb-3">
              <label htmlFor="title" className="form-label">
                Başlık
              </label>
              <input
                id="title"
                className={`form-control ${invalid('title')}`}
                value={form.title}
                maxLength={80}
                onChange={(e) => update('title', e.target.value)}
              />
              <div className="invalid-feedback">{errors.title}</div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label htmlFor="recipient" className="form-label">
                  Kime
                </label>
                <input
                  id="recipient"
                  className={`form-control ${invalid('recipient')}`}
                  value={form.recipient}
                  onChange={(e) => update('recipient', e.target.value)}
                />
                <div className="invalid-feedback">{errors.recipient}</div>
              </div>
              <div className="col-md-6">
                <label htmlFor="openAt" className="form-label">
                  Açılış tarihi
                </label>
                <input
                  id="openAt"
                  type="date"
                  min={minDate}
                  className={`form-control ${invalid('openAt')}`}
                  value={form.openAt}
                  onChange={(e) => update('openAt', e.target.value)}
                />
                <div className="invalid-feedback">{errors.openAt}</div>
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="mood" className="form-label">
                Ruh hali
              </label>
              <select
                id="mood"
                className="form-select"
                value={form.mood}
                onChange={(e) => update('mood', e.target.value as CapsuleMood)}
              >
                {MOOD_OPTIONS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Mesaj
              </label>
              <textarea
                id="message"
                rows={7}
                className={`form-control ${invalid('message')}`}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
              />
              <div className="invalid-feedback">{errors.message}</div>
            </div>

            <div className="mb-4">
              <label htmlFor="tags" className="form-label">
                Etiketler
              </label>
              <input
                id="tags"
                className="form-control"
                placeholder="okul, aile, hedef"
                value={tagText}
                onChange={(e) => setTagText(e.target.value)}
              />
              <div className="form-text">Virgülle ayırarak yazın.</div>
            </div>

            <div className="d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
                İptal
              </button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting && <span className="spinner-border spinner-border-sm me-2" />}
                {submitLabel}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
