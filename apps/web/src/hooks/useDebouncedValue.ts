'use client';

import { useEffect, useState } from 'react';

/**
 * Return a debounced copy of `value` that only updates after `delayMs` of
 * quiet. Standard building block for search-as-you-type inputs so each
 * keystroke doesn't fire a request.
 */
export function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}
