'use client';

import { useCallback, useEffect, useState } from 'react';

type WidgetState<T> = {
  url: string | null;
  requestId: number;
  data: T | null;
  hasError: boolean;
};

export function useWidgetData<T>(url: string) {
  const [requestId, setRequestId] = useState(0);
  const [state, setState] = useState<WidgetState<T>>({
    url: null,
    requestId: -1,
    data: null,
    hasError: false,
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return (await response.json()) as T;
      })
      .then((data) => {
        if (!controller.signal.aborted) {
          setState({ url, requestId, data, hasError: false });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ url, requestId, data: null, hasError: true });
        }
      });

    return () => controller.abort();
  }, [url, requestId]);

  const retry = useCallback(() => {
    setRequestId((current) => current + 1);
  }, []);

  const isLoading = state.url !== url || state.requestId !== requestId;

  return {
    data: isLoading ? null : state.data,
    isLoading,
    hasError: isLoading ? false : state.hasError,
    retry,
  };
}
