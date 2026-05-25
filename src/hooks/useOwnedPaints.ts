import { useState, useEffect } from 'preact/hooks';

const STORAGE_KEY = 'warpaints-owned';

export function useOwnedPaints() {
  const [owned, setOwned] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return new Set(JSON.parse(saved) as string[]);
    } catch { /* ignore */ }
    return new Set();
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...owned]));
  }, [owned]);

  return [owned, setOwned] as const;
}
