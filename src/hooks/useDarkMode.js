import { useEffect, useState } from 'react';

/**
 * Applies `data-theme="dark" | "light"` to the document root so that
 * every component (which reads CSS variables) reacts automatically.
 * State only — no localStorage, per artifact/runtime constraints.
 */
export default function useDarkMode() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return [isDark, () => setIsDark((prev) => !prev)];
}
