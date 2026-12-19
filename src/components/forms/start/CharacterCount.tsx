'use client';

import { useEffect, useState } from 'react';

export function CharacterCount({ value, max, min }: { value: string; max: number; min?: number }) {
  const [count, setCount] = useState(value.length);

  useEffect(() => {
    const timer = setTimeout(() => setCount(value.length), 500);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <p className="hint figure" aria-live="polite" aria-atomic="true">
      {count} / {max}
      {min === undefined ? null : ` · at least ${min} characters`}
    </p>
  );
}
