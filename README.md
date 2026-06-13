# Wisdom Institute of Technology

A responsive training institute website for Wisdom Institute of Technology. The app presents programs, events, testimonials, gallery content, contact options, and an admin dashboard for managing course and media content.

## Features

- Modern landing page with hero, about, courses, events, gallery, FAQ, and contact sections
- Course detail pages with syllabus, outcomes, schedule, and certificate information
- Admin dashboard for managing courses, events, and gallery items
- Supabase-based admin authentication and storage integration
- Optional Express + MongoDB backend for auth, courses, and gallery APIs
- Responsive UI built with reusable React components

## Tech Stack

- React 19
- TypeScript
- Vite
- TanStack Router
- Tailwind CSS
- Radix UI
- Supabase
- Express, MongoDB, and Mongoose for the optional backend

## Getting Started

Install frontend dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

Update `.env` with your Supabase and contact form keys, then start the development server:

```bash
npm run dev
```

The frontend runs on the local Vite URL shown in the terminal.

## Backend

The optional backend is located in `server/`.

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

By default, the API runs at `http://localhost:4000` and expects a local MongoDB instance or a MongoDB Atlas connection string.

## Available Scripts

```bash
npm run dev       # Start the frontend development server
npm run build     # Build for production
npm run preview   # Preview the production build
npm run lint      # Run ESLint
npm run format    # Format files with Prettier
```

## Project Structure

```text
src/components/site   Main website sections
src/components/ui     Shared UI components
src/routes            Application routes
src/data              Static course data
src/integrations      Supabase clients and auth helpers
server                Optional Express + MongoDB API
```
