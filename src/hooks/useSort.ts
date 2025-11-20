import { useMemo, useCallback } from 'react';

export function useSort(setSort: (s: string) => void) {
  const options = useMemo(
    () => [
      { label: 'Newest', value: 'new' },
      { label: 'Top', value: 'top' },
      { label: 'Relevance', value: 'relevance' },
    ],
    [],
  );

  const changeSort = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSort(e.target.value);
    },
    [setSort],
  );

  return { options, changeSort };
}
