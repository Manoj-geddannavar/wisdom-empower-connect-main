# Wisdom Institute — Express + MongoDB backend

A standalone backend for the Wisdom Institute frontend. Runs separately from the React app.

## Stack

- Express 4
- MongoDB via Mongoose
- JWT auth (Bearer token in `Authorization` header)
- multer (local disk uploads in `server/uploads/`)
- bcryptjs for password hashing

## Run locally

```bash
cd server
cp .env.example .env       # then edit values
npm install
npm run dev                # or: npm start
```

The API will be available at `http://localhost:4000`.

Make sure MongoDB is running locally (or point `MONGO_URI` at MongoDB Atlas).

## Frontend env

In the React app's `.env` set:

```
VITE_API_URL=http://localhost:4000
```

## First admin

The very first account created via `POST /api/auth/signup` is automatically
promoted to `admin`. Every subsequent signup is a regular `user`.

## Endpoints

### Auth

- `POST /api/auth/signup` `{ email, password }` → `{ token, user }`
- `POST /api/auth/login` `{ email, password }` → `{ token, user }`
- `GET  /api/auth/me` (Bearer) → `{ user }`

### Courses

- `GET    /api/courses` → `{ items: [...] }`
- `GET    /api/courses/:slug` → `{ course }`
- `POST   /api/courses` (admin) `{ title, tagline, icon, duration, mode, level, overview, certificate, outcomes, syllabus, schedule }`
- `DELETE /api/courses/:id` (admin)

### Gallery

- `GET    /api/gallery` → `{ items: [...] }`
- `POST   /api/gallery` (admin) multipart `image` + optional `caption`
- `DELETE /api/gallery/:id` (admin)

Uploaded images are served from `/uploads/<filename>`.

## Image storage notes

This backend stores uploaded images on local disk (`server/uploads/`). That's
the simplest setup for development and small VPS deployments.

For production on platforms with ephemeral filesystems (Heroku, Render free
tier, most serverless), switch to one of:

- **MongoDB GridFS** — keep everything in MongoDB; one DB backup covers media too.
- **S3 / R2 / Cloudinary** — upload from the route handler using their SDK and
  store the returned URL in `GalleryImage.imageUrl`.

Either swap is a localized change in `server/routes/gallery.js`.
