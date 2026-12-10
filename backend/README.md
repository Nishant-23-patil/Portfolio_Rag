# Resume RAG deployment

## Local development

1. Copy `.env.example` to `.env` in this directory.
2. Set `GROQ_API_KEY` for generated answers. Set `QDRANT_URL` and `QDRANT_API_KEY` to use Qdrant Cloud; leaving them empty uses local Qdrant.
3. Start the API from this directory:

   ```powershell
   .\.venv\Scripts\python.exe -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8001
   ```

4. Start the portfolio from the repository root with `npm run dev`. The Vite proxy forwards `/api` requests to the local API.

## Deploy the portfolio and API to Render

The repository root contains a `render.yaml` Blueprint for both the static portfolio and the FastAPI RAG service. In Render, choose **New > Blueprint**, connect this repository, and deploy the Blueprint from `main`.

When prompted, provide these values:

- API service: `GROQ_API_KEY`, `QDRANT_URL`, `QDRANT_API_KEY`, and `FRONTEND_ORIGINS`
- Static site: `VITE_RAG_API_URL`

Set `FRONTEND_ORIGINS` to the exact static-site origin (no trailing slash), and `VITE_RAG_API_URL` to the API service origin (no trailing slash or `/api`). If those URLs are not available during the initial Blueprint setup, deploy the services first, then add the variables in each service's **Environment** settings and redeploy.

Use Qdrant Cloud for persistent vectors; Render's local filesystem is not a durable Qdrant store. Keep all API keys in Render's environment settings, never in the frontend or repository. Rotate any credentials that have been shared outside their provider's secret manager.

The Blueprint uses Render's free web-service plan. Free API services spin down after 15 minutes without traffic, so the first chat request after idle may take about a minute to start.
