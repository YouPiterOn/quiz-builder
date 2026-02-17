# Quiz Builder

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment

**Backend** (`backend/`):

- Copy `backend/.env.example` to `backend/.env`.
- Defaults: `PORT=3001`, `DATABASE_PATH=quiz-builder.sqlite`, `CORS_ORIGIN=http://localhost:3000`.

**Frontend** (`frontend/`):

- Copy `frontend/.env.example` to `frontend/.env.local`.
- Set `NEXT_PUBLIC_API_BASE_URL=http://localhost:3001` so the app talks to the local API.

## Run the project

You need both backend and frontend running.

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

## Open the app

- Website:  http://localhost:3000
- API docs: http://localhost:3001/docs
