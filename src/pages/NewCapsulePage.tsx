import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CapsuleFormData } from '../interfaces/Capsule';
import { createCapsule } from '../services/capsuleService';
import PageHeader from '../components/PageHeader';
import CapsuleForm from '../components/CapsuleForm';

// Yeni kapsül ekleme formunu gösteriyorum.
export default function NewCapsulePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formdan gelen yeni kapsülü ekleme servisine gönderiyorum.
  const handleSubmit = async (data: CapsuleFormData) => {
    setIsSubmitting(true);
    try {
      await createCapsule(data);
      navigate('/arsiv');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <PageHeader title="Yeni Kapsül" />
      <CapsuleForm
        submitLabel="Kaydet"
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}
