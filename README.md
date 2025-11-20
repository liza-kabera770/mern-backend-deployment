# MERN Deployment Project (Task 1)

This repository contains the production-ready backend (Express + Mongoose) and frontend (Vite + React) examples for Task 1:
- Production-ready Express app with security headers, compression, logging, central error handling.
- MongoDB connection with connection pooling.
- Frontend uses route-level code splitting (React.lazy + Suspense).

## Run locally

### Backend
```bash
cd backend
npm install
# create .env from .env.example and fill MONGO_URI
npm run dev

FRONTEND
cd frontend
npm install
npm run dev
# build
npm run build
# preview build
npm run preview

---

# Commands to run (Windows CMD / PowerShell)

From project root:

```cmd
cd your-mern-project\backend
npm install
# create a .env based on .env.example and edit MONGO_URI
copy .env.example .env
# open .env in an editor and replace placeholders
npm run dev


IN ANOTHER TERMINAL
cd your-mern-project\frontend
npm install
npm run dev
# To build for production:
npm run build
# Preview the built site:
npm run preview
import path from 'path';
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(process.cwd(), '../frontend/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(process.cwd(), '../frontend/dist/index.html'));
  });
}
