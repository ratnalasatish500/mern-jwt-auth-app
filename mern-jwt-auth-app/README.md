# MERN JWT Auth App

A clean MERN project with JWT-based register/login, protected backend routes, React auth context, protected frontend routes, and a minimal responsive UI.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT tokens with 1 hour expiration
- Protected Express routes
- React Context API for auth state
- Token storage in localStorage
- Axios interceptor for auth headers
- Clean Vite React UI

## Project Structure

```text
mern-jwt-auth-app/
  client/   React frontend
  server/   Express + MongoDB backend
```

## Setup

1. Install dependencies:

```bash
npm run install-all
```

2. Create backend environment file:

```bash
cp server/.env.example server/.env
```

3. Update `server/.env` with your MongoDB connection string and JWT secret.

4. Run both frontend and backend:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/protected`

Protected requests must include:

```text
x-auth-token: YOUR_JWT_TOKEN
```

## Production Notes

- Use a strong `JWT_SECRET`.
- Use HTTPS in production.
- Consider httpOnly cookies for higher token security.
- Keep `.env` out of GitHub.
