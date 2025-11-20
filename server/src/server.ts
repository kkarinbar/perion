import express, { type Request, type Response } from 'express';
import cors from 'cors';

type RedditListingChild = {
  data: Record<string, unknown>;
};

type RedditListing = {
  data: {
    children: RedditListingChild[];
  };
};

type RedditApiResponse = RedditListing[];

const app = express();
const PORT = 3000;
const REDDIT_BASE = 'https://www.reddit.com';

app.use(cors());
app.use(express.json());

async function fetchRedditJSON(endpoint: string): Promise<unknown> {
  const url = `${REDDIT_BASE}${endpoint}`;
  const response = await fetch(url);

  if (!response.ok) {
    console.error(
      `[fetchRedditJSON] Failed to fetch. Status: ${response.status}, URL: ${url}`,
    );
    throw new Error('Failed to fetch Reddit data');
  }

  const json = await response.json();
  console.log('[fetchRedditJSON] Success, received data' + url);
  return json;
}

app.get('/', (_req: Request, res: Response) => {
  console.log('[GET /] OK');
  res.json({ message: 'Server is working!' });
});

app.get('/api/search.json', async (req: Request, res: Response) => {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    const sort = typeof req.query.sort === 'string' ? req.query.sort : 'new';
    const after = typeof req.query.after === 'string' ? req.query.after : '';

    const query = encodeURIComponent(q);
    const data = await fetchRedditJSON(
      `/search.json?q=${query}&sort=${sort}&after=${after}`,
    );

    res.json(data);
  } catch (err) {
    console.error('[GET /api/search.json] Error:', err);
    if (
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      'message' in err
    ) {
      res.status(err.status as number).json({
        error: err.message,
        body: (err as any).body,
      });
    } else {
      res.status(500).json({ error: (err as Error).message });
    }
  }
});

app.get('/api/post/:id', async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id) return res.status(400).json({ error: 'No post ID provided' });

  try {
    const data = await fetchRedditJSON(`/comments/${id}`);
    res.json(data);
  } catch (err) {
    console.error(`[GET /api/post/${id}] Error:`, err);
    if (
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      'message' in err
    ) {
      res.status(err.status as number).json({
        error: err.message,
        body: (err as any).body,
      });
    } else {
      res.status(500).json({ error: (err as Error).message });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
