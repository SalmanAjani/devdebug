# DevDebug

> An AI-enhanced debugging journal. Never solve the same bug twice.

DevDebug helps developers capture bugs, error messages, root causes, code snippets, and working solutions in one searchable knowledge base—organized by technologies, tags, and collections.

---

## Features

- **Debug Entries & Slide-Over Drawer** — Document bugs with title, description, raw error message, root cause, solution, code snippets, status (`OPEN` / `RESOLVED`), technologies, and tags. Click any entry to inspect or edit it inline in a slide-over drawer.
- **Collections & Pinned Entries** — Group related entries into collections (many-to-many) and pin important entries for quick access.
- **Recently Viewed & Filtering** — Track recently viewed entries and filter by status, technology, or collection.
- **Authentication & Security** — Powered by NextAuth v5 with Email/Password (bcrypt) and GitHub OAuth, email verification via Resend, forgot/reset password flows, and Upstash Redis rate limiting on auth endpoints.
- **User Profile** — View account stats, change password, or delete your account.
- **Dark Mode First** — Built with Tailwind CSS v4, shadcn/ui, and category color tokens for frontend, backend, database, DevOps, and AI technologies.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Server Components, Server Actions) |
| **UI** | [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Lucide Icons](https://lucide.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (`strict: true`) |
| **Database & ORM** | [Neon PostgreSQL](https://neon.com/) + [Prisma 7](https://www.prisma.io/) (`@prisma/adapter-neon`) |
| **Authentication** | [NextAuth v5](https://authjs.dev/) (JWT strategy, Prisma Adapter) |
| **Validation** | [Zod](https://zod.dev/) |
| **Email & Rate Limiting** | [Resend](https://resend.com/) & [Upstash Redis](https://upstash.com/) |
| **Testing** | [Vitest](https://vitest.dev/) |

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **PostgreSQL** database (e.g. [Neon](https://neon.com/))
- Optional: GitHub OAuth app, [Resend](https://resend.com/) API key, and [Upstash Redis](https://upstash.com/) credentials

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable | Required | Description |
| --- | :---: | --- |
| `DATABASE_URL` | Yes | Pooled Neon PostgreSQL connection string (used at runtime) |
| `DIRECT_URL` | Yes | Unpooled Neon PostgreSQL connection string (used by Prisma CLI) |
| `AUTH_SECRET` | Yes | NextAuth secret (generate with `npx auth secret`) |
| `AUTH_URL` | Yes | Public origin URL (e.g. `http://localhost:3000`) |
| `AUTH_GITHUB_ID` | No | GitHub OAuth App Client ID |
| `AUTH_GITHUB_SECRET` | No | GitHub OAuth App Client Secret |
| `RESEND_API_KEY` | No | Resend API key for verification & password reset emails |
| `EMAIL_VERIFICATION_ENABLED` | No | Set to `"false"` to skip email verification during local dev |
| `UPSTASH_REDIS_REST_URL` | No | Upstash Redis REST URL for auth rate limiting (disabled if unset) |
| `UPSTASH_REDIS_REST_TOKEN` | No | Upstash Redis REST token |

### 3. Set up the database

Run Prisma migrations and seed the database:

```bash
npm run db:migrate
npm run db:seed
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Run `prisma migrate dev` |
| `npm run db:deploy` | Apply migrations in production (`prisma migrate deploy`) |
| `npm run db:status` | Check migration status |
| `npm run db:seed` | Seed technologies and sample data |
| `npm run db:studio` | Open Prisma Studio |

---

## Project Structure

```text
├── prisma/                 # Prisma schema, migrations, and seed script
├── src/
│   ├── actions/            # Next.js Server Actions (entries, auth, profile, etc.)
│   ├── app/
│   │   ├── (auth)/         # Sign-in, register, forgot/reset password pages
│   │   ├── (dashboard)/    # Protected dashboard, collections, pinned, profile
│   │   ├── api/            # Route handlers (NextAuth, register, verify-email, entries)
│   │   ├── globals.css     # Tailwind v4 @theme tokens and base styles
│   │   ├── layout.tsx      # Root layout (dark mode default, Geist fonts, Toaster)
│   │   └── page.tsx        # Public landing page
│   ├── components/         # Feature & UI components (auth, entries, layout, ui)
│   ├── generated/prisma/   # Generated Prisma 7 client
│   ├── lib/                # Database queries, Zod schemas, auth helpers, utilities
│   └── types/              # TypeScript type augmentations
└── .env.example            # Environment variable template
```
