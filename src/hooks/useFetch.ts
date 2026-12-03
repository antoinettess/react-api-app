import { useEffect, useState } from "react";

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}
const cache = new Map<string, unknown>();

export default function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(() => {
    return (cache.get(url) as T) || null;
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);

  useEffect(() => {
    if (cache.has(url)) {
      setData(cache.get(url) as T);
      setLoading(false);
      return;
    }
    const controller = new AbortController();

    setData(null);
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка при загрузке данных");
        }
        return response.json();
      })
      .then((jsonData: T) => {
        cache.set(url, jsonData);
        setData(jsonData);
        setLoading(false);
      })
      .catch((error) => {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setError(error instanceof Error ? error.message : "Неизвестная ошибка");
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [url, attempt]);
  const refetch = () => {
    cache.delete(url);
    setAttempt((prev) => prev + 1);
  };
  return {
    data,
    loading,
    error,
    refetch,
  };
}
