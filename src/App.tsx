import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import NewCapsulePage from './pages/NewCapsulePage';
import EditCapsulePage from './pages/EditCapsulePage';
import CapsuleDetailPage from './pages/CapsuleDetailPage';
import NotFoundPage from './pages/NotFoundPage';

// Sayfaların yönlendirmelerini tanımlıyorum.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/arsiv" element={<ArchivePage />} />
        <Route path="/yeni" element={<NewCapsulePage />} />
        <Route path="/kapsul/:id" element={<CapsuleDetailPage />} />
        <Route path="/kapsul/:id/duzenle" element={<EditCapsulePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
