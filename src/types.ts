export type RedditPostData = {
  id?: string;
  author?: string;
  title?: string;
  permalink?: string;
  url_overridden_by_dest?: string;
  selftext?: string;
};
export type RedditPost = {
  id: string;
  title: string;
  author: string;
  url: string;
  text?: string;
  thumb?: string;
};
export type ErrorObj = {
  message: string;
  status?: number;
  statusText?: string;
  url?: string;
  body?: unknown;
};
