import type { ReactNode } from "react";

interface DataStateProps<T> {
  loading: boolean;
  error: string | null;
  data: T[] | null;
  emptyMessage?: string;
  render: (data: T[]) => ReactNode;
  onRetry?: () => void;
}

export default function DataState<T>({
  loading,
  error,
  data,
  emptyMessage = "Нет данных",
  render,
  onRetry,
}: DataStateProps<T>) {
  if (loading) return <p>Loading...</p>;
  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        {onRetry && <button onClick={onRetry}>Повторить попытку </button>}
      </div>
    );
  }
  if (!data || data.length === 0) return <p>{emptyMessage}</p>;

  return <>{render(data)}</>;
}
