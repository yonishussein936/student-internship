import { useEffect, useState } from 'react';

/**
 * Delays updating the returned value until `delay` ms have passed
 * without the input changing. Used to avoid re-filtering large lists
 * on every keystroke.
 */
export default function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
