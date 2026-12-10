import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: string;
  title: string;
  text: string;
  action?: ReactNode;
}

// Listelenecek kayıt olmadığında boş durum ekranını gösteriyorum.
export default function EmptyState({ icon = 'bi-inbox', title, text, action }: EmptyStateProps) {
  return (
    <div className="text-center bg-white border rounded py-5 px-3">
      <i className={`bi ${icon} fs-1 text-muted d-block mb-2`} />
      <h5>{title}</h5>
      <p className="text-muted">{text}</p>
      {action}
    </div>
  );
}
