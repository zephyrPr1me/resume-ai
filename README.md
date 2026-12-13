# Resume AI Insight

Resume AI Insight helps review and optimize resumes using AI. The project includes a FastAPI backend and a Next.js frontend.

## Features

- Analyze resume text or PDF/TXT files.
- Compare a resume with a job description.
- Generate profile improvement recommendations.
- Browse available free AI models.

## Requirements

- [uv](https://docs.astral.sh/uv/getting-started/installation/)
- Python 3.12 or newer
- Node.js 20 or newer and npm
- An [OpenRouter API key](https://openrouter.ai/keys) for AI-powered features

## Start locally

From the repository root, install the Python dependencies and create the virtual environment:

```bash
uv sync
```

Create a `.env` file in the repository root and add your OpenRouter key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
```

Start the backend from the repository root:

```bash
uv run --project . --directory backend uvicorn app.main:app --reload
```

The backend runs at [http://localhost:8000](http://localhost:8000). Interactive API documentation is available at [http://localhost:8000/docs](http://localhost:8000/docs).

In a second terminal, install and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). By default, the frontend connects to the backend at `http://localhost:8000`. To use another backend URL, set `NEXT_PUBLIC_API_URL` before starting the frontend.

## Development

Install the development dependency group:

```bash
uv sync --group dev
```

Run backend linting from the repository root:

```bash
uv run ruff check .
uv run ruff format --check .
```

Run the frontend linter from `frontend/`:

```bash
npm run lint
```

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/health` | Backend health check |
| `GET` | `/api/v1/models-free/` | List free OpenRouter models |
| `POST` | `/api/v1/analyze-resume/` | Analyze an uploaded PDF or TXT resume |
| `POST` | `/api/v1/analyze-resume-text/` | Analyze resume text |
| `POST` | `/api/v1/match-job/` | Match resume text against a job description |
| `POST` | `/api/v1/generate-profile-recommendations/` | Generate profile recommendations |

## Repository layout

```text
backend/app/    FastAPI application
frontend/       Next.js application
test/backend/   Backend tests
pyproject.toml  Python project and dependency configuration
uv.lock         Locked Python dependencies
```

## License

Licensed under the [MIT License](LICENSE).
