import '../styles.css';
import './styles.css';

import defaultThumb from '../assets/default.webp';
import type { RedditPost } from '../types';
import React from 'react';

export function PostCardComponent({ post }: { post: RedditPost }) {
  const thumbSrc = post?.thumb || defaultThumb;
  return (
    <div className="post-card">
      <div className="left">
        {thumbSrc && (
          <img
            src={thumbSrc}
            alt={post?.title}
            onError={(e) => {
              e.currentTarget.src = defaultThumb;
            }}
          />
        )}
        <p className="author" title={post?.author}>
          by {post?.author}
        </p>
      </div>
      <div className="right">
        <h3>
          <a
            href={`/post/${post?.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {post.title}
          </a>
        </h3>
        {post.text && <p>{post.text ?? ''}</p>}
      </div>
    </div>
  );
}

export default React.memo(PostCardComponent);
