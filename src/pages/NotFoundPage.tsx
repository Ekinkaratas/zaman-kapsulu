import { Link } from 'react-router-dom';

// Bulunamayan sayfalar için 404 ekranını gösteriyorum.
export default function NotFoundPage() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-4">404</h1>
      <p className="text-muted mb-4">Aradığınız sayfa veya kapsül bulunamadı.</p>
      <Link to="/" className="btn btn-primary">
        Ana sayfaya dön
      </Link>
    </div>
  );
}
