import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import defaultThumb from '../../assets/default.webp';
import './PostDetails.css';
import { fetchPost } from '../../api/api';
import ErrorMessage from '../error-component/ErrorMessage';

export function PostDetails() {
  const { id } = useParams<{ id: string }>();

  const {
    data: post,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['redditPost', id],
    queryFn: () => fetchPost(id),
    enabled: !!id,
    retry: false,
  });

  if (error) {
    const err = error as {
      message: string;
      status?: number;
      statusText?: string;
      url?: string;
      body?: unknown;
    };

    return (
      <ErrorMessage
        title={`Error ${err.status ?? ''} ${err.statusText ?? ''}`}
        message={
          <>
            <div>{err.message}</div>
            {err.url && <div>URL: {err.url}</div>}
            {err.body && (
              <pre style={{ whiteSpace: 'pre-wrap' }}>
                Details: {JSON.stringify(err.body, null, 2)}
              </pre>
            )}
          </>
        }
        onRetry={() => refetch()}
      />
    );
  }

  if (isLoading) {
    return <div className="loader"></div>;
  }

  if (!post) {
    return <div className="post-details">No post found</div>;
  }

  return (
    <div className={`post-details post-border-bg`}>
      <div className="header">
        {post?.thumb && (
          <img
            src={post.thumb}
            alt={post.title}
            onError={(e) => {
              e.currentTarget.src = defaultThumb;
            }}
          />
        )}
        <div className="text-block">
          <h2>{post.title}</h2>
          <p className="author">by {post.author}</p>
          {post.text && <p className="text">{post.text}</p>}
        </div>
      </div>
      <a
        className="reddit-link"
        href={`https://www.reddit.com${post.url}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        View on Reddit
      </a>
    </div>
  );
}
