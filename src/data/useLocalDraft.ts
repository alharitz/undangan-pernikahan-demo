import { useEffect, useState } from 'react';
import { readStored, storeLocal } from './localStorage';

export function useLocalDraft<T>(key: string, initial: T) {
  const [draft, setDraft] = useState(() => readStored(key, initial));
  useEffect(() => {
    storeLocal(key, draft);
  }, [key, draft]);
  return [draft, setDraft] as const;
}
