import type { RedditPost } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

export const fetchPost = async (
  id: string | undefined,
): Promise<RedditPost> => {
  if (!id) throw new Error('No post ID provided');

  const res = await fetch(`${API_URL}/api/post/${id}.json`);

  let json: any = null;
  try {
    json = await res.json();
  } catch {
    throw new Error(`Failed to fetch post data. Status: ${res.status}`);
  }

  if (!res.ok) {
    throw new Error(
      json?.error ?? `Failed to fetch post data. Status: ${res.status}`,
    );
  }

  let postData;
  for (const listing of json) {
    if (listing?.data?.children?.length > 0) {
      postData = listing?.data?.children[0]?.data;
      if (postData) break;
    }
  }

  if (!postData) throw new Error('Post data not found');

  return {
    id: postData.id,
    author: postData.author,
    title: postData.title,
    url: postData.permalink,
    thumb: postData.url_overridden_by_dest?.startsWith('http')
      ? postData.url_overridden_by_dest
      : undefined,
    text: postData.selftext,
  };
};
