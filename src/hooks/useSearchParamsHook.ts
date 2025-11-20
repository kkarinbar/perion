import { useSearchParams } from 'react-router-dom';
import { useMemo, useCallback } from 'react';

export const useSearchParamsHook = () => {
  const [params, setParams] = useSearchParams();

  const query = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'new';

  const setQuery = useCallback(
    (q: string) => setParams({ q, sort }),
    [setParams, sort],
  );

  const setSort = useCallback(
    (s: string) => setParams({ q: query, sort: s }),
    [setParams, query],
  );

  return useMemo(
    () => ({ query, sort, setQuery, setSort }),
    [query, sort, setQuery, setSort],
  );
};
