import { useEffect, useState } from "react";

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`Villa: ${res.status}`);
        const json: T = await res.json();
        if (!ignore) setData(json);
      } catch (err) {
        if (!ignore) setError(err instanceof Error ? err.message : "Óþekkt villa");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [url, reloadKey]);

  function reload() {
    setReloadKey((k) => k + 1);
  }

  return { data, loading, error, reload };
}
