Reddit Posts Viewer
Overview

This is a React application that displays a list of Reddit posts based on user search input and sorting options. It uses a proxy server to handle Reddit API requests.

Why a Proxy Server? 🔒

Reddit’s official API does not allow direct requests from the browser due to CORS (Cross-Origin Resource Sharing) restrictions. Browsers block these requests for security reasons.

By routing all API requests through a proxy server running alongside the client, this app can:

Bypass CORS restrictions safely.

Securely handle Reddit data without exposing any sensitive API keys or tokens in the client code.

Provide a flexible layer for future improvements such as caching, data transformation, rate limiting, and logging.

This keeps the client lightweight, focused on UI rendering and user experience, while the server manages data fetching and logic.

Features ✨

🔍 Search Reddit posts with debounced input to avoid excessive API calls.

🔄 Sort posts by various criteria.

📜 Infinite scrolling: loads more posts automatically as you scroll down.

🌙 Dark mode for improved user comfort in low light.

🚀 Integrated react-window (version 2.2.3) for list virtualization and improved rendering performance with large datasets.

📱 Responsive design.

Performance & Optimization Notes ⚡

The proxy server supports server-side caching strategies to reduce latency and API request volume.

Using react-window enhances performance by only rendering visible items in the viewport, improving speed and memory usage.

Debouncing user input reduces unnecessary API calls while typing.

The server can be extended with rate limiting, batching, and response compression for scalability.

Project Structure 📁
client/
├── Dockerfile
├── docker-compose.yml
├── package.json
├── src/
│ ├── App.tsx
│ ├── hooks/
│ ├── components/
│ └── assets/
server/
├── Dockerfile.server
├── package.json
└── src/
└── server.ts (Express proxy server)

Running the Application with Docker 🐳

Clone the repo and navigate to the client directory (root of the project).

Build and start the containers:

docker compose up --build

Open your browser and visit:

http://127.0.0.1:5173/

The React app will be served on port 5173, and the proxy server will listen internally on port 3000.

How to Run Locally Without Docker 🛠️
Server
cd server
npm install
npm run dev

Client
cd client
npm install
npm run dev

Open http://localhost:5173
in your browser.

Environment Variables ⚙️

The client uses the VITE_API_URL environment variable to direct API requests.

In development with Docker Compose, this is set to:

VITE_API_URL=http://localhost:3000

You can customize it in .env or docker-compose.yml.
Running the Application Locally

This project has client (React) and server (proxy for Reddit API) parts. You can run them both locally without Docker.

1. Server (Proxy for Reddit API)

Navigate to the server folder, install dependencies, and start the server:

cd server
npm install
npm run dev

By default, the server will run on http://localhost:3000.
It handles all API requests to Reddit, bypassing CORS restrictions.

2 Client (React App)

Open a new terminal, go to the client folder, install dependencies, and start the development server:

cd client
npm install
npm run dev

By default, Vite will serve the client on http://localhost:5173.

Make sure the .env file in client/ points to the local server:

VITE_API_URL=http://localhost:3000

Additional Notes 📝

The React app includes a dark mode toggle (or styling) for better accessibility.

The infinite scroll uses an IntersectionObserver to fetch more posts as you scroll.

The app uses React Query for caching and managing API data.

The proxy server handles all requests to Reddit’s API, preventing CORS errors.

react-window (v2.2.3) is integrated to boost list rendering performance.

The application is responsive.
