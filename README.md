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

Create a `.env` file in the repository root and add your OpenRouter key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
```

From the repository root, install backend and frontend dependencies:

```bash
make setup
```

Start the backend and frontend together:

```bash
make dev
```

The frontend is available at [http://localhost:3000](http://localhost:3000), the backend at [http://localhost:8000](http://localhost:8000), and interactive API documentation at [http://localhost:8000/docs](http://localhost:8000/docs). Stop both development servers with Ctrl+C.
`make run` is an equivalent alias.

You can also run the services separately from the repository root:

```bash
make backend
make frontend
```

By default, the frontend connects to the backend at `http://localhost:8000`. To use another backend URL, set `NEXT_PUBLIC_API_URL` before starting the frontend.

## Frontend

The `frontend/` directory contains the Next.js 16, React, and TypeScript web application, styled with Tailwind CSS. It lets users select an available free AI model, analyze resume text, compare a resume with a job description, and view profile recommendations. The first available model is selected automatically unless the user chooses another one.

The frontend uses `http://localhost:8000` as its default API URL. To connect it to a different backend, create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-backend.example.com
```

Set this value before starting or building the frontend. From `frontend/`, the available commands are:

```bash
npm run dev    # Start the development server
npm run build  # Build for production
npm run start  # Start the production server
npm run lint   # Run ESLint
```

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

## Continuous integration

The GitHub Actions workflow in `.github/workflows/ci.yml` runs the backend test suite and builds the frontend on pull requests and pushes to `master`. Deployment is not configured.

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
