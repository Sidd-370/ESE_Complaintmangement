# Smart Complaint Management System

MERN stack complaint management application for the AIML ESE case study.

## Features

- User signup and login with JWT authentication
- Password hashing with bcrypt
- Complaint registration with name, email, title, description, category, location, and status
- Complaint list with location search and category filter
- Complaint status update
- Complaint deletion
- AI complaint analysis for urgency, department suggestion, summary, and auto response
- Floating lower-right chatbot widget for project support and complaint guidance
- Protected frontend pages and protected backend APIs

## Tech Stack

- React and Vite frontend
- Node.js and Express backend
- MongoDB and Mongoose database
- OpenRouter AI API integration

## Backend APIs

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/complaints`
- `GET /api/complaints`
- `GET /api/complaints?category=Water Supply`
- `GET /api/complaints/search?location=Ghaziabad`
- `PUT /api/complaints/:id`
- `DELETE /api/complaints/:id`
- `POST /api/ai/analyze`
- `POST /api/ai/chat`

Protected APIs require:

```txt
Authorization: Bearer <token>
```

## Environment Variables

Backend `.env`:

```txt
PORT=5000
MONGO_URI=<mongodb_connection_string>
JWT_SECRET=<jwt_secret>
OPENROUTER_API_KEY=<openrouter_api_key>
```

Frontend `.env`:

```txt
VITE_API_URL=http://localhost:5000/api
```

For Render deployment, update `frontend/.env.production` with the live backend API URL.

## Run Locally

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Smoke test (automated API checks):

```bash
# from project root
npm run smoke
```

The `smoke` script will create a temporary user, create a complaint, update its status, call the AI analysis endpoint, and delete the complaint. Check console output for JSON steps.

## Deployment

Deploy the backend and frontend on Render. Add the backend environment variables in Render, then set the frontend `VITE_API_URL` to the deployed backend API URL.
