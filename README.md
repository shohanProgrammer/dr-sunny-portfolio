# Dr. Md. Sanwar Hossain – Portfolio Website

A full-stack doctor portfolio website with admin panel built with Next.js 15, Tailwind CSS, Prisma ORM, and SQLite.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set up Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Edit `.env.local` if needed (defaults are ready for local dev).

### 3. Initialize Database & Seed Data
```bash
npm run setup
```
This runs Prisma generate + db push + seed in one command.

### 4. Start Development Server
```bash
npm run dev
```

Visit: **http://localhost:3000**

---

## 🔐 Admin Panel

URL: **http://localhost:3000/admin**

Default Credentials:
- **Username:** `admin`
- **Password:** `admin123`

> Change these in `.env.local` before deploying to production.

---

## 📋 Features

### Public Website
- **Hero Section** – Doctor photo, name, qualifications, CTA button
- **About / Bio** – Biography and highlight stats
- **Qualifications** – Degree badges and specialization grid
- **Chambers** – Clinic locations with map embeds
- **Health Advice** – Blog articles with rich text content
- **Testimonials** – Patient reviews with star ratings
- **Contact** – Contact form + social media links

### Admin Panel
- **Bio Manager** – Edit all profile info + photo upload
- **Chambers Manager** – Add/edit/delete clinic locations
- **Advices Manager** – Rich text editor (TipTap) for health articles
- **Testimonials Manager** – Add/edit/delete patient reviews
- **Contact Info** – Update phone, email, social links
- **Gallery** – Upload and manage photos
- **Messages Inbox** – View contact form submissions

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Database | SQLite via Prisma ORM |
| Auth | JWT (httpOnly cookies) |
| Rich Text | TipTap Editor |
| Icons | Lucide React |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Public homepage
│   ├── layout.tsx               # Root layout
│   ├── advice/[id]/page.tsx     # Article detail page
│   ├── admin/                   # Admin panel
│   │   ├── page.tsx             # Dashboard
│   │   ├── login/page.tsx       # Login
│   │   ├── bio/page.tsx
│   │   ├── chambers/page.tsx
│   │   ├── advices/page.tsx
│   │   ├── testimonials/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── gallery/page.tsx
│   │   └── messages/page.tsx
│   └── api/                     # API routes
│       ├── auth/login|logout|me/
│       ├── bio/
│       ├── chambers/[id]/
│       ├── advices/[id]/
│       ├── testimonials/[id]/
│       ├── contact/
│       ├── messages/[id]/
│       ├── gallery/[id]/
│       └── upload/
├── components/
│   ├── public/                  # Website sections
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Qualifications.tsx
│   │   ├── Chambers.tsx
│   │   ├── Advices.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── admin/                   # Admin UI components
│       ├── Sidebar.tsx
│       ├── Toast.tsx
│       └── TipTapEditor.tsx
├── lib/
│   ├── db.ts                    # Prisma client
│   └── auth.ts                  # JWT utilities
└── middleware.ts                 # Route protection
```

---

## ⚙️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed with sample data |
| `npm run setup` | Full setup (generate + push + seed) |

---

## 🔧 Environment Variables

See `.env.example` for all required variables.

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | SQLite file path |
| `JWT_SECRET` | Secret key for JWT signing |
| `ADMIN_USERNAME` | Admin login username |
| `ADMIN_PASSWORD` | Admin login password |
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
