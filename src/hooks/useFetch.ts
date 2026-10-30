import { useEffect, useState } from "react";

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export default function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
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
        setData(jsonData);
        setLoading(false);
      })
      .catch((error) => {
        if (error instanceof Error && error.name !== "AbortError") {
          setError(error.message);
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [url]);
  return { data, loading, error };
}
