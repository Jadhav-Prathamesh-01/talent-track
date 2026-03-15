# TalentTrack - Candidate Management & Hiring Workflow Platform

<div align="center">
	<img src="public/talentrack-logo.svg" alt="TalentTrack Banner" width="760" />

	<br />
	<br />

	<img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
	<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
	<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
	<img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
	<img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
	<img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose" />
	<img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
	<img src="https://img.shields.io/badge/Lottie-00DDB3?style=for-the-badge" alt="Lottie" />

	<h3 align="center">Smart Hiring Dashboard with Role-Based Access</h3>

	<p align="center">
		TalentTrack is a full-stack recruitment management app built with Next.js App Router and MongoDB.
		It includes secure authentication, role-based navigation, candidate registration workflows, and an admin dashboard for hiring insights.
	</p>
</div>

---

## Table of Contents

1. Introduction
2. Core Features
3. Tech Stack
4. Project Screens & Media
5. Folder Structure
6. API Overview
7. Environment Variables
8. Quick Start
9. Authentication & Roles
10. Deployment
11. Future Improvements

## Introduction

TalentTrack is designed to simplify candidate intake and hiring visibility for teams.

The platform currently includes:
- Public marketing home page
- Candidate registration flow
- Role-based authentication system
- Admin-only dashboard insights
- Persistent MongoDB data storage

The current auth model supports two roles:
- Admin: can access Dashboard + Add Candidate
- User: can access Add Candidate only

## Core Features

### 1) Landing Experience
- Hero section with branded content and embedded media
- Feature highlights for requisitions and candidate management
- Responsive Navbar + Footer across pages

### 2) Candidate Registration
- Structured form for hiring operations with 13 fields
- Stores data in MongoDB using Mongoose schema
- Success and error messaging for submission status

### 3) Dashboard Analytics (Admin Only)
- Total candidates count
- Candidates added today
- Interviews scheduled today
- Candidate list table with interview and entry dates

### 4) Authentication & Authorization
- Signup and Login with hashed passwords (bcryptjs)
- JWT cookie-based session handling
- Role-driven visibility in Navbar
- Protected page access checks for dashboard and candidate form

### 5) UX Enhancements
- White-background form and auth pages with black input text
- Lottie animation support on Login and Signup pages
- Profile circle in navbar after login with user details and logout

## Tech Stack

### Frontend
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Lottie React

### Backend (within Next.js API routes)
- Next.js Route Handlers
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Cookie-based auth session

## Project Screens & Media

### Brand Banner (Logo)
<div align="center">
	<img src="public/talentrack-logo.svg" alt="TalentTrack Logo" width="560" />
</div>

### Product Walkthrough Video
<div align="center">
	<video src="public/candidate.mp4" controls width="820"></video>
</div>

### Candidate Section Visual
<div align="center">
	<img src="public/Find-Best-People.jpg" alt="Find Best People" width="820" />
</div>

## Folder Structure

```text
talent-track/
├── app/
│   ├── page.tsx                    # Home page
│   ├── layout.tsx                  # Global layout + metadata
│   ├── login/page.tsx              # Login page with Lottie
│   ├── signup/page.tsx             # Signup page with Lottie
│   ├── add-candidate/page.tsx      # Candidate form page (protected)
│   ├── dashboard/page.tsx          # Admin dashboard (protected)
│   ├── components/
│   │   ├── Navbar.tsx              # Role-aware navbar
│   │   └── Footer.tsx              # Footer links and branding
│   └── api/
│       ├── candidates/route.ts     # Candidate create/list
│       └── auth/
│           ├── login/route.ts
│           ├── signup/route.ts
│           ├── me/route.ts
│           ├── logout/route.ts
│           └── seed-admin/route.ts
├── lib/
│   ├── mongodb.ts                  # MongoDB connection utility
│   └── auth.ts                     # JWT and password helpers
├── models/
│   ├── Candidate.ts                # Candidate schema
│   └── User.ts                     # User schema with role
├── public/
│   ├── talentrack-logo.svg
│   ├── candidate.mp4
│   ├── login.json
│   ├── candidate.json
│   └── Find-Best-People.jpg
└── README.md
```

## API Overview

### Authentication
- POST /api/auth/signup
	- body: name, email, password
	- creates user with role logic
- POST /api/auth/login
	- body: email, password
	- validates credentials and sets token cookie
- GET /api/auth/me
	- returns currently logged-in user from cookie token
- POST /api/auth/logout
	- clears auth cookie
- POST /api/auth/seed-admin
	- creates or upgrades admin user

### Candidate Management
- POST /api/candidates
	- create candidate record
- GET /api/candidates
	- fetch all candidates sorted by newest first

## Environment Variables

Create a file named .env.local in project root:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<db>?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-strong-secret
```

Recommended:
- Use a strong random JWT_SECRET in production
- Keep .env.local private (never commit secrets)

## Quick Start

### 1) Install dependencies

```bash
npm install
```

### 2) Configure env

Add .env.local with MONGODB_URI and JWT_SECRET.

### 3) Run development server

```bash
npm run dev
```

Open:
- http://localhost:3000

### 4) Seed admin account (one time)

Call this endpoint once:

```bash
curl -X POST http://localhost:3000/api/auth/seed-admin
```

## Authentication & Roles

### Internal Role Rules
- admin@talent.track is treated as admin
- All other emails are regular users

### Default Admin Credentials
- Email: admin@talent.track
- Password: TalentTrack

### UI Access Rules
- Not logged in: only Login button visible in navbar
- Logged in user: Add Candidate visible
- Logged in admin: Add Candidate + Dashboard visible

## Deployment

TalentTrack can be deployed on Vercel.

1. Push repo to GitHub
2. Import project in Vercel
3. Add environment variables:
	 - MONGODB_URI
	 - JWT_SECRET
4. Deploy

For other platforms, ensure Node.js support and set the same env variables.

## Future Improvements

- Replace client-side auth checks with middleware-based route protection
- Add forgot-password and email verification flow
- Add pagination and filters on dashboard candidate table
- Add form-level validation schema (Zod/Yup)
- Add audit logs and admin activity history

---

<div align="center">
	Built for fast, structured, and role-aware hiring workflows.
</div>
