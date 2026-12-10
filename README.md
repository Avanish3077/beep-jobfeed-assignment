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

Use Node.js 24.24.0 LTS or another version compatible with the installed Vite and ESLint dependencies.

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

## Challenges Faced and Solutions

## Challenges Faced and Solutions

| Challenge | Solution |
|---|---|
| Case-sensitive city normalization | Normalized city names before alias lookup. |
| Incorrect minimum experience extraction | Extracted numeric values and selected the minimum experience. |
| Duplicate job listings | Used normalized company, title and city values for duplicate detection. |
| Node.js and Vite compatibility issues | Updated Node.js and resolved dependency installation issues. |
| PowerShell execution policy restrictions | Used `npm.cmd` to execute npm commands on Windows. |
| Incorrect initial Git remote configuration | Updated the remote URL to point to the correct GitHub repository. |
| Incorrect frontend deployment | Configured Vercel to use the frontend subdirectory and Vite preset. |
| Cross-origin API connection failure | Configured FastAPI CORS to allow requests from the production frontend. |

These challenges were resolved through debugging, local testing and deployment verification.

## Limitations

- The application uses the provided JSON dataset rather than a live database.
- The free backend hosting service may experience a cold-start delay after inactivity.
- All 10 local Python tests passed, but hidden evaluation tests have not been verified.

## AI Assistance

ChatGPT was used for debugging, code implementation, frontend design and testing guidance. The original assignment tests were preserved.

## Live Demo

- **Frontend:** https://beep-jobfeed-ui.vercel.app
- **Backend API:** https://beep-jobfeed-assignment.onrender.com
- **API Documentation:** https://beep-jobfeed-assignment.onrender.com/docs
- **Source Code:** https://github.com/Avanish3077/beep-jobfeed-assignment

The frontend is deployed on Vercel and the backend is hosted on Render. Both services are connected through a REST API.