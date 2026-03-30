# TechStartup Site

A modern, secure organization website built with **Next.js 16**, **Clerk**, **Supabase**, and **Prisma**.

## Tech Stack

- **Framework**: Next.js 16.1 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **ORM**: Prisma
- **Auth**: Clerk
- **Validation**: Zod
- **Forms**: React Hook Form

## Features

- ✅ Public pages (Home, Blog, About, Contact)
- ✅ Admin dashboard (protected)
- ✅ Blog CRUD with categories/tags
- ✅ Role-based access (Admin only posting)
- ✅ User sync via Clerk webhooks
- ✅ Responsive design
- ✅ SEO optimized

## Setup

### 1. Install dependencies

```bash
bun install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Fill in your credentials:
- **Supabase**: Get from [supabase.com](https://supabase.com) dashboard
- **Clerk**: Get from [clerk.com](https://clerk.com) dashboard

### 3. Generate Prisma client

```bash
bun run db:generate
```

### 4. Push database schema

```bash
bun run db:push
```

### 5. Seed the database (optional)

```bash
bun run db:seed
```

### 6. Run development server

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Making yourself an Admin

1. Sign up via Clerk on your site
2. Go to Supabase dashboard → Table Editor → users
3. Find your user and change `role` from `USER` to `ADMIN`
4. Refresh your site - you now have admin access!

## Project Structure

```
src/
├── app/
│   ├── (public)/      # Public routes
│   ├── (auth)/        # Auth routes
│   ├── admin/         # Protected admin
│   └── api/           # API routes
├── components/
│   ├── ui/            # Reusable UI
│   ├── layout/        # Header, Footer
│   └── admin/         # Admin components
├── lib/               # Utilities
└── actions/           # Server actions
```

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start dev server |
| `bun run build` | Build for production |
| `bun run start` | Start production server |
| `bun run db:generate` | Generate Prisma client |
| `bun run db:push` | Push schema to database |
| `bun run db:studio` | Open Prisma Studio |
| `bun run db:seed` | Seed database |

## Deployment

Deploy to Vercel:

```bash
vercel
```

Make sure to:
1. Add all environment variables in Vercel dashboard
2. Set up Clerk webhook pointing to `https://yourdomain.com/api/webhooks/clerk`

## License

MIT
