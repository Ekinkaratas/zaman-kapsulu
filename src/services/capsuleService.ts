import type { Capsule, CapsuleFormData } from "../interfaces/Capsule";
const STORAGE_KEY = "gorevler";

// Kayıtlı tüm kapsülleri getiriyorum.
export async function getCapsules(): Promise<Capsule[]> {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

// Verilen id'ye sahip tek bir kapsülü getiriyorum.
export async function getCapsuleById(id: string): Promise<Capsule | undefined> {
  const capsules = await getCapsules();

  if (capsules.length === 0) {
    return undefined;
  }

  const dataById = capsules.find((capsule) => capsule.id === id);

  return dataById;
}

// Formdan gelen veriyle yeni bir kapsül ekliyorum.
export async function createCapsule(data: CapsuleFormData): Promise<void> {
  const capsules = await getCapsules();

  const newData: Capsule = {
    createdAt: new Date().toISOString(),
    ...data,
    id: crypto.randomUUID(),
  };

  capsules.push(newData);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
}

// Var olan bir kapsülün bilgilerini güncelliyorum.
export async function updateCapsule(
  id: string,
  data: CapsuleFormData,
): Promise<void> {
  const capsules = await getCapsules();

  if (capsules.length === 0) {
    return;
  }

  const dataIndex = capsules.findIndex((capsule) => capsule.id === id);

  if (dataIndex === -1) {
    return;
  }

  capsules[dataIndex] = {
    ...capsules[dataIndex],
    ...data,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
}

// Kapsülü açıldı olarak işaretliyorum.
export async function openCapsule(id: string): Promise<void> {
  const capsules = await getCapsules();

  if (capsules.length === 0) {
    return;
  }

  const dataIndex = capsules.findIndex((capsule) => capsule.id === id);

  if (dataIndex === -1) {
    return;
  }

  capsules[dataIndex] = {
    ...capsules[dataIndex],
    openedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
}

// Verilen id'ye sahip kapsülü siliyorum.
export async function deleteCapsule(id: string): Promise<void> {
  const capsules = await getCapsules();

  if (capsules.length === 0) {
    return;
  }

  const updatedCapsules = capsules.filter((capsule) => capsule.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCapsules));
}
