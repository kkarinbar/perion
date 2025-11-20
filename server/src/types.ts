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

export type RedditApiResponse = RedditListing[];

// -----------------------------
// Error Type
// -----------------------------
type RedditFetchError = {
  status: number;
  statusText: string;
  message: string;
  body: unknown;
  url: string;
};

// Type Guard - No ANY used
function isRedditError(err: unknown): err is RedditFetchError {
  return (
    typeof err === 'object' &&
    err !== null &&
    'status' in err &&
    'statusText' in err &&
    'message' in err &&
    'body' in err &&
    'url' in err
  );
}

const app = express();
const PORT = 3000;
const REDDIT_BASE = 'https://www.reddit.com';

app.use(cors());
app.use(express.json());

async function fetchRedditJSON(endpoint: string): Promise<unknown> {
  const url = `${REDDIT_BASE}${endpoint}`;
  const response = await fetch(url);

  const raw = await response.text();

  let jsonBody: unknown = raw;

  try {
    jsonBody = JSON.parse(raw);
  } catch {
    jsonBody = raw;
  }

  if (!response.ok) {
    throw {
      status: response.status,
      statusText: response.statusText,
      message: `Reddit API Error (${response.status})`,
      body: jsonBody,
      url,
    };
  }

  return jsonBody;
}

app.get('/', (_req: Request, res: Response) => {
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
  } catch (err: unknown) {
    if (isRedditError(err)) {
      res.status(err.status).json({
        error: err.message,
        status: err.status,
        statusText: err.statusText,
        body: err.body,
        url: err.url,
      });
    } else if (err instanceof Error) {
      res.status(500).json({ error: err.message });
    } else {
      res.status(500).json({ error: 'Unknown server error' });
    }
  }
});

app.get('/api/post/:id', async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: 'No post ID provided' });
  }

  try {
    const data = await fetchRedditJSON(`/comments/${id}`);
    res.json(data);
  } catch (err: unknown) {
    if (isRedditError(err)) {
      res.status(err.status).json({
        error: err.message,
        status: err.status,
        statusText: err.statusText,
        body: err.body,
        url: err.url,
      });
    } else if (err instanceof Error) {
      res.status(500).json({ error: err.message });
    } else {
      res.status(500).json({ error: 'Unknown server error' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
