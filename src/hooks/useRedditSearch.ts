import { useInfiniteQuery } from '@tanstack/react-query';
import type { RedditPost } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

type RedditApiChild = {
  data: {
    id: string;
    author: string;
    title: string;
    permalink: string;
    thumbnail?: string;
    preview?: { images: { source: { url: string } }[] };
    selftext?: string;
  };
};

type RedditApiResponse = {
  data: {
    children: RedditApiChild[];
    after: string | null;
  };
};

export type RedditPage = {
  children: RedditPost[];
  after: string | null;
};

export const useRedditSearch = (query: string, sort: string) => {
  const fetchReddit = async ({
    pageParam = '',
    signal,
  }: {
    pageParam?: string;
    signal: AbortSignal;
  }) => {
    const url = `${API_URL}/api/search.json?q=${encodeURIComponent(
      query
    )}&sort=${sort}&after=${pageParam}`;

    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error('Failed to fetch Reddit');

    const json: RedditApiResponse = await res.json();

    const posts: RedditPost[] = json.data.children.map((c) => ({
      id: c.data.id,
      author: c.data.author,
      title: c.data.title,
      url: c.data.permalink,
      thumb: c.data.thumbnail?.startsWith('http')
        ? c.data.thumbnail
        : c.data.preview?.images?.[0]?.source?.url,
      text: c.data.selftext,
    }));

    return { children: posts, after: json.data.after ?? null };
  };

  return useInfiniteQuery({
    queryKey: ['reddit', query, sort] as const,
    queryFn: ({ pageParam, signal }) =>
      fetchReddit({ pageParam, signal }),
    getNextPageParam: (lastPage) => lastPage.after ?? undefined,
    enabled: Boolean(query),
    initialPageParam: '',
  });
};
