# JobFeed — Engineering Assignment

A job discovery application for freshers and early-career professionals, built for the Beep engineering hiring task.

**Primary track:** Backend  
**Additional demonstration:** Mobile-first React frontend

## Features

- Case-insensitive city normalization and role search
- Duplicate job removal
- Minimum experience parsing
- Fresher-only filtering
- Newest-first job sorting
- REST API with interactive Swagger documentation
- Responsive frontend with live search and city filters
- Loading, error and empty-result states

## Technology Stack

- Backend: Python, FastAPI, Uvicorn
- Frontend: React, Vite, CSS
- Testing: Pytest, ESLint
- Data: Provided fictional job dataset

## Run the Backend

From the project root:

```bash
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

API documentation: http://127.0.0.1:8000/docs

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /jobs | Search and filter jobs |
| GET | /cities | Available normalized cities |

Example:

```text
GET /jobs?city=Pune&q=analyst&fresher_only=true
```

## Run the Frontend

Use Node.js 26 LTS or another version compatible with the installed Vite and ESLint dependencies.

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

The frontend uses the local API by default. Set `VITE_API_URL` to use a deployed backend.

## Testing

Run from the project root:

```bash
python -m pytest -q
```

Result: 10 tests passed, including all three original tests.

Frontend verification:

```bash
cd frontend
npm run build
npm run lint
```

Production build and lint completed successfully.

## Limitations

- Uses the provided fictional JSON dataset rather than a live database.
- Hidden evaluation tests have not been run.
- Public deployment is not yet verified.

## AI Assistance

ChatGPT was used for debugging, code implementation, frontend design and testing guidance. The original assignment tests were preserved.