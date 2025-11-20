import { useRef, useEffect, useMemo, useState } from 'react';
import { useSearchParamsHook } from './hooks/useSearchParamsHook';
import { useSort } from './hooks/useSort';
import { useRedditSearch } from './hooks/useRedditSearch';
import { useDebounce } from './hooks/useDebounce';
import logo from './assets/reddit.png';
import SearchBar from './components/search-bar/SearchBar';
import { List } from 'react-window';
import './App.css';
import ErrorMessage from './components/error-component/ErrorMessage';
import { Row } from './components/RowComponent';
import { useWindowSize } from './hooks/useWindowSize';

export default function App() {
  const { query, sort, setQuery, setSort } = useSearchParamsHook();
  const debouncedQuery = useDebounce(query);
  const { options, changeSort } = useSort(setSort);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const { height } = useWindowSize();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isError,
    error,
    refetch,
  } = useRedditSearch(debouncedQuery, sort);

  useEffect(() => {
    if (isError && error) {
      const err = error as any;
      const message = [
        err.message,
        err.status ? `Status: ${err.status}` : '',
        err.statusText ? `StatusText: ${err.statusText}` : '',
        err.url ? `URL: ${err.url}` : '',
        err.body ? `Body: ${JSON.stringify(err.body)}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      setFetchError(message);
    } else {
      setFetchError(null);
    }
  }, [isError, error]);

  useEffect(() => {
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage().catch((err) => {
          const e = err as any;

          const message = [
            e.message,
            e.status ? `Status: ${e.status}` : '',
            e.statusText ? `StatusText: ${e.statusText}` : '',
            e.url ? `URL: ${e.url}` : '',
            e.body ? `Body: ${JSON.stringify(e.body)}` : '',
          ]
            .filter(Boolean)
            .join('\n');

          setFetchError(message);
        });
      }
    });

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  const posts = useMemo(
    () => data?.pages.flatMap((page) => page.children) ?? [],
    [data],
  );
  const showNoResults =
    debouncedQuery.trim() !== '' &&
    !isLoading &&
    !fetchError &&
    posts.length === 0;
  return (
    <div className="container">
      <div className="header">
        <div className="logo-search">
          <img src={logo} alt="Reddit" />
          <SearchBar defaultValue={query} onSubmit={setQuery} />
        </div>

        <select className="sort" value={sort} onChange={changeSort}>
          {options.map((op) => (
            <option key={op.value} value={op.value}>
              {op.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <div className="loader"></div>}

      {fetchError && (
        <ErrorMessage
          title="Reddit API Error"
          message={fetchError}
          onRetry={() => {
            setFetchError(null);
            refetch();
          }}
        />
      )}

      {showNoResults && <div className="no-results">No Results</div>}
      {posts?.length > 0 && (
        <List
          rowComponent={Row}
          rowCount={posts.length}
          rowHeight={height / 5}
          rowProps={{ posts }}
          className="posts-list"
        />
      )}

      {hasNextPage && <div ref={loaderRef} className="loader-trigger"></div>}
    </div>
  );
}
