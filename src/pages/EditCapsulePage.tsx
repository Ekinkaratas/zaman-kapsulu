import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { CapsuleFormData } from '../interfaces/Capsule';
import { useCapsules } from '../hooks/useCapsules';
import { updateCapsule } from '../services/capsuleService';
import PageHeader from '../components/PageHeader';
import CapsuleForm from '../components/CapsuleForm';
import NotFoundPage from './NotFoundPage';

// Seçilen kapsülü düzenleme formunda gösteriyorum.
export default function EditCapsulePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { capsules, isLoading } = useCapsules();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const capsule = capsules.find((c) => c.id === id);
  if (!capsule) return isLoading ? null : <NotFoundPage />;

  const initialData: CapsuleFormData = {
    title: capsule.title,
    message: capsule.message,
    recipient: capsule.recipient,
    mood: capsule.mood,
    tags: capsule.tags,
    openAt: capsule.openAt.slice(0, 10),
  };

  // Düzenlenen kapsülü güncelleme servisine gönderiyorum.
  const handleSubmit = async (data: CapsuleFormData) => {
    setIsSubmitting(true);
    try {
      await updateCapsule(capsule.id, data);
      navigate(`/kapsul/${capsule.id}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <PageHeader title="Kapsülü Düzenle" subtitle={capsule.title} />
      <CapsuleForm
        key={capsule.id}
        initialData={initialData}
        submitLabel="Güncelle"
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}
