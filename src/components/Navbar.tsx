import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

// Üst menüyü ve mobil açılır menüyü gösteriyorum.
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Mobil menüyü kapatıyorum.
  const close = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={close}>
          <i className="bi bi-hourglass-split me-2" />
          Zaman Kapsülü
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-nav"
          aria-expanded={isOpen}
          aria-label="Menüyü aç/kapat"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div id="main-nav" className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link" onClick={close}>
                Ana Sayfa
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/arsiv" className="nav-link" onClick={close}>
                Kapsüllerim
              </NavLink>
            </li>
          </ul>
          <Link to="/yeni" className="btn btn-primary btn-sm" onClick={close}>
            <i className="bi bi-plus-lg me-1" />
            Yeni Kapsül
          </Link>
        </div>
      </div>
    </nav>
  );
}
