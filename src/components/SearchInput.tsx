import { useEffect, useState } from 'react';
import { useSearchStore } from '../state/searchStore';

export default function SearchInput() {
  // Read the value stored in Zustand
  const q = useSearchStore((s) => s.q);
  const setQ = useSearchStore((s) => s.setQ);

  // Local State so we can debounce without pressing the global state every keypress
  const [local, setLocal] = useState(q);

  useEffect(() => {
    // A small delay before sending the value to the store (debounce)
    const t = setTimeout(() => {
      setQ(local.trim());
    }, 400);

    // Clearing the timer when the user types quickly
    return () => clearTimeout(t);
  }, [local, setQ]);

  return (
    <input
      aria-label="search"
      placeholder="Search characters by name..."
      value={local}
      onChange={(e) => setLocal(e.target.value)}
      style={{ padding: 8, width: '100%', maxWidth: 420 }}
    />
  );
}
