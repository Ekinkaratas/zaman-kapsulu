import { useCallback, useEffect, useState } from "react";
import type { Capsule } from "../interfaces/Capsule";
import { getCapsules } from "../services/capsuleService";

// Sayfalara kapsül listesini ve yüklenme durumunu sağlıyorum.
export function useCapsules() {
  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Hem ilk açılışta hem de ekleme/silme sonrası çalışacak tek fonksiyon:
  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getCapsules();
      setCapsules(data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Sayfa ilk yüklendiğinde aynı refresh fonksiyonunu tetikliyoruz.
  useEffect(() => {
    refresh();
  }, [refresh]);

  return { capsules, isLoading, refresh };
}
