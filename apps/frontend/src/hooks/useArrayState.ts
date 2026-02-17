import { useCallback, useState } from 'react';

export function useArrayState<T>(initial: T[] = []) {
  const [items, setItems] = useState<T[]>(initial);

  const add = useCallback((item: T) => {
    setItems((prev) => [...prev, item]);
  }, []);

  const removeAt = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateAt = useCallback((index: number, value: T) => {
    setItems((prev) => prev.map((item, i) => (i === index ? value : item)));
  }, []);

  return { items, add, removeAt, updateAt };
}
