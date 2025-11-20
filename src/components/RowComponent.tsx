import { type RowComponentProps } from 'react-window';
import type { RedditPost } from '../types';
import PostCard from './PostCard';

export const Row = ({
  index,
  style,
  posts,
}: RowComponentProps<{
  posts: RedditPost[];
}>) => {
  const item = posts[index];
  return (
    <div style={style}>
      <PostCard key={item.id} post={item} />
    </div>
  );
};
