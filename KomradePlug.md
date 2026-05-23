# Komrade Plug — Project Overview

> **Tagline:** Campus events, plugged in.
> **Version:** 1.0.0 (MVP)
> **Stack:** Next.js 14 · Fastify · PostgreSQL · Redis · Docker

---

## Table of Contents

1. [Project Description](#1-project-description)
2. [Core Features](#2-core-features)
3. [Tech Stack](#3-tech-stack)
4. [System Architecture](#4-system-architecture)
5. [Repository Structure](#5-repository-structure)
6. [Frontend Structure](#6-frontend-structure)
7. [Backend Structure](#7-backend-structure)
8. [Database Schema](#8-database-schema)
9. [Redis Caching Strategy](#9-redis-caching-strategy)
10. [API Endpoints](#10-api-endpoints)
11. [Docker Setup](#11-docker-setup)
12. [Environment Variables](#12-environment-variables)
13. [Deployment Targets](#13-deployment-targets)
14. [Implementation Checklist](#14-implementation-checklist)

---

## 1. Project Description

**Komrade Plug** is a campus-first events platform built specifically for Kenyan university students. It allows any comrade to post events — bashes, hackathons, career talks, cultural nights, sports events, and more — while others can discover, RSVP, and share them.

Unlike generic event platforms, Komrade Plug is built around **campus identity** (students see their university's feed by default), a **Plug Score** hype meter, and **Kenyan-native UX** (WhatsApp one-tap share, M-Pesa ticket tags, Sheng-flavoured copy).

### What makes it different

| Problem | Komrade Plug's answer |
|---|---|
| Events spread via scattered WhatsApp forwards | One canonical feed per campus, shareable to WhatsApp in one tap |
| No campus-specific discovery | Sign up with your university, see only your campo's events |
| No social proof before attending | Plug Score — live hype meter per event |
| Going to events alone is awkward | Squad Up — link with solo attendees before the day |
| Paid event info buried in descriptions | Entry tags: Free · Paid · Free Food · Mchanga · BYOB |

---

## 2. Core Features

### MVP (v1.0)

- **Campus feed** — sign up, pick your university, see your campo's events sorted by Plug Score
- **Weka Event** — any comrade can post an event in under 2 minutes (title, campus, category, date, venue, entry type, poster image)
- **Event categories** — Bash, Tech & Hackathon, Career Talk, Cultural Night, Sports, Comedy Night, Open Mic, Campus Worship, Food Festival, Inter-campo, Student Politics, Other
- **RSVP — Niko Hii** — one-tap attend/unattend with optimistic UI and live count
- **Plug Score** — hype meter calculated from RSVPs, shares, and event age: `score = (rsvps × 3 + shares × 2) / hoursOld`
- **Plug Score states** — Blazing (>80) · Growing (40–80) · Chill (<40)
- **Entry tags** — Free · Paid (with M-Pesa paybill) · Free Food · Mchanga · BYOB
- **Happening Now banner** — events occurring today, surfaced at the top of feed
- **WhatsApp share** — one-tap generates a pre-written message with event title, date, and link
- **Explore** — browse all campuses, filter by category, date, and entry type
- **Inter-campo events** — events open to all universities (hackathons, career fairs, big bashes)
- **Trending** — top 10 events cross-campus by Plug Score

### Post-MVP (v2+)

- Squad Up — match solo attendees going to the same event
- Vibe Check — pre-event prediction + post-event rating
- Organiser analytics dashboard
- Push notifications via PWA
- M-Pesa ticket purchase integration
- Verified organiser badges

---

## 3. Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14 (App Router) | Frontend framework, SSR, routing |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.x | Utility-first styling |
| Zustand | 4.x | Client state (auth, filters) |
| SWR | 2.x | Server state, data fetching, revalidation |
| Axios | 1.x | HTTP client with interceptors |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| Fastify | 4.x | REST API server |
| TypeScript | 5.x | Type safety |
| Prisma | 5.x | ORM and database migrations |
| @fastify/jwt | 8.x | JWT access + refresh token auth |
| @fastify/cors | 8.x | Cross-origin request handling |
| @fastify/rate-limit | 9.x | Rate limiting backed by Redis |
| @fastify/multipart | 3.x | Multipart form data (image uploads) |
| bcrypt | 5.x | Password hashing |
| Zod | 3.x | Request/response validation schemas |
| ioredis | 5.x | Redis client |

### Data

| Technology | Purpose |
|---|---|
| PostgreSQL 16 | Primary relational database |
| Redis 7 | Caching, rate limiting, session store |
| Prisma Migrate | Database migrations |

### Infrastructure

| Technology | Purpose |
|---|---|
| Docker + Docker Compose | Local development environment |
| Cloudinary | Event poster image storage and transformation |
| Vercel | Frontend deployment |
| Fly.io / Railway | Backend deployment |
| Supabase / Neon | Managed PostgreSQL (production) |
| Upstash | Managed Redis (production) |

### Monorepo

| Technology | Purpose |
|---|---|
| npm workspaces | Monorepo package management |
| Turborepo | Build pipeline and caching (optional) |
| ESLint + Prettier | Code quality and formatting |

---

## 4. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                              │
│              Next.js 14 — Vercel                            │
│   App Router · SWR · Zustand · Tailwind CSS                 │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTPS REST
┌────────────────────────▼────────────────────────────────────┐
│                      API SERVER                             │
│              Fastify — Fly.io / Railway                     │
│   Modules · Plugins · Middleware · Zod Schemas              │
└──────┬─────────────────────────────────────┬────────────────┘
       │                                     │
┌──────▼──────┐                    ┌─────────▼──────┐
│  PostgreSQL  │                    │     Redis       │
│  (Supabase / │                    │   (Upstash)     │
│    Neon)     │                    │  Cache · Rate   │
│  via Prisma  │                    │  Limit          │
└─────────────┘                    └────────────────┘
       │
┌──────▼──────┐
│  Cloudinary  │
│  Image Store │
└─────────────┘
```

### Request flow

```
Browser → Next.js page (SSR or CSR)
       → Axios API client (lib/api.ts)
       → Fastify route → middleware/authenticate.ts
       → module controller → module service
       → Redis (cache hit?) → YES: return cached
                            → NO: module repository
                               → Prisma → PostgreSQL
                               → cache result in Redis
                               → return to client
```

---

## 5. Repository Structure

```
komrade-plug/                         ← monorepo root
│
├── apps/
│   ├── web/                          ← Next.js 14 frontend
│   └── api/                          ← Fastify backend
│
├── packages/
│   ├── types/                        ← shared TypeScript types & enums
│   ├── utils/                        ← shared helpers (plugScore, slugify, dates)
│   └── config/                       ← shared eslint, tsconfig, prettier configs
│
├── infra/
│   ├── docker-compose.yml            ← local dev environment
│   ├── docker-compose.prod.yml       ← production overrides
│   ├── Dockerfile.api                ← Fastify Docker image
│   └── .env.example                  ← environment variable template
│
├── package.json                      ← npm workspaces root
├── turbo.json                        ← Turborepo pipeline (optional)
├── .gitignore
└── README.md
```

---

## 6. Frontend Structure

> **Rule:** `app/` pages are thin (30–50 lines). All logic lives in `features/`. One CSS file per component. No file exceeds 500 lines.

```
apps/web/
│
├── app/                              ← Next.js App Router (thin pages only)
│   ├── (auth)/                       ← route group — no main layout
│   │   ├── login/
│   │   │   └── page.tsx              ← imports from features/auth
│   │   └── signup/
│   │       └── page.tsx              ← imports from features/auth
│   │
│   └── (main)/                       ← route group — with navbar + providers
│       ├── layout.tsx                ← Navbar + BottomNav + auth guard
│       ├── page.tsx                  ← / home — imports from features/feed
│       ├── events/
│       │   ├── new/
│       │   │   └── page.tsx          ← imports from features/events
│       │   └── [id]/
│       │       └── page.tsx          ← imports from features/events
│       ├── explore/
│       │   └── page.tsx              ← imports from features/explore
│       └── profile/
│           └── page.tsx              ← imports from features/profile
│
├── features/                         ← ALL business logic lives here
│   │
│   ├── auth/                         ← registration, login, campus selection
│   │   ├── LoginForm.tsx
│   │   ├── login.css                 ← styles for login only
│   │   ├── SignupForm.tsx
│   │   ├── signup.css                ← styles for signup only
│   │   ├── CampusPicker.tsx          ← university dropdown on signup
│   │   ├── campus-picker.css
│   │   ├── useLogin.ts               ← login mutation + error handling
│   │   ├── useSignup.ts              ← signup + campus selection logic
│   │   └── auth.types.ts             ← LoginPayload · SignupPayload · AuthUser
│   │
│   ├── events/                       ← event card, detail, post form
│   │   ├── EventCard.tsx             ← card shown in feed (plug score, tags, RSVP)
│   │   ├── event-card.css
│   │   ├── EventDetail.tsx           ← full event page layout
│   │   ├── event-detail.css
│   │   ├── WekeEventForm.tsx         ← post/edit event form
│   │   ├── weke-event-form.css
│   │   ├── HappeningNow.tsx          ← "live today" banner
│   │   ├── happening-now.css
│   │   ├── useEvents.ts              ← SWR fetchers + mutations
│   │   ├── useRsvp.ts                ← optimistic RSVP toggle
│   │   └── events.types.ts           ← Event · EntryType · EventCategory
│   │
│   ├── feed/                         ← campus feed + filtering
│   │   ├── CampusFeed.tsx            ← event grid for current campus
│   │   ├── campus-feed.css
│   │   ├── FilterBar.tsx             ← category · date · entry type filters
│   │   ├── filter-bar.css
│   │   ├── TrendingBar.tsx           ← cross-campus trending strip
│   │   ├── trending-bar.css
│   │   └── useFeed.ts                ← feed fetch with filter params
│   │
│   ├── explore/                      ← browse all campuses
│   │   ├── ExploreGrid.tsx
│   │   ├── explore.css
│   │   ├── CampusCard.tsx
│   │   ├── campus-card.css
│   │   └── useExplore.ts
│   │
│   ├── profile/                      ← my events + RSVPs
│   │   ├── ProfileHeader.tsx
│   │   ├── profile-header.css
│   │   ├── MyEvents.tsx
│   │   ├── my-events.css
│   │   ├── MyRsvps.tsx
│   │   ├── my-rsvps.css
│   │   └── useProfile.ts
│   │
│   └── shared/                       ← reusable across multiple features
│       ├── PlugScoreBadge.tsx         ← Blazing · Growing · Chill badge
│       ├── plug-score-badge.css
│       ├── WhatsAppShare.tsx          ← one-tap share button
│       ├── whatsapp-share.css
│       ├── EntryTags.tsx              ← Free · Paid · Food · Mchanga pills
│       ├── entry-tags.css
│       ├── RsvpButton.tsx             ← "Niko Hii" optimistic toggle
│       └── rsvp-button.css
│
├── components/
│   └── ui/                           ← pure design system — zero business logic
│       ├── Button.tsx    button.css
│       ├── Badge.tsx     badge.css
│       ├── Input.tsx     input.css
│       ├── Modal.tsx     modal.css
│       └── Spinner.tsx   spinner.css
│
├── lib/
│   ├── api.ts                        ← Axios instance, base URL, interceptors, token attach
│   ├── auth.ts                       ← token storage, refresh logic, logout
│   └── utils.ts                      ← date format, slugify, truncate, whatsapp URL builder
│
├── store/
│   ├── authStore.ts                  ← Zustand: user, token, isAuthenticated
│   └── filterStore.ts                ← Zustand: activeCampus, category, date, entryType
│
├── types/
│   └── index.ts                      ← re-exports from @komrade/types
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### Frontend file-size rules

| File type | Max lines | Action if exceeded |
|---|---|---|
| `page.tsx` | 50 | Extract to feature component |
| Feature component | 300 | Split into sub-components |
| CSS file | 200 | Split by concern |
| Hook | 150 | Split into smaller hooks |
| `layout.tsx` | 80 | Extract providers |

---

## 7. Backend Structure

> **Rule:** Routes → Controller → Service → Repository. No layer skips. `repository.ts` is the only file that imports Prisma. No business logic in routes or controllers.

```
apps/api/
│
├── src/
│   │
│   ├── modules/                      ← feature-based — one folder per domain
│   │   │
│   │   ├── users/                    ← registration, login, profile, token refresh
│   │   │   ├── users.routes.ts       ← POST /auth/signup · POST /auth/login
│   │   │   │                         ← POST /auth/refresh · GET /me · PATCH /me
│   │   │   ├── users.controller.ts   ← parse request · call service · send reply
│   │   │   ├── users.service.ts      ← bcrypt hash · JWT sign/refresh · token logic
│   │   │   ├── users.repository.ts   ← all Prisma queries for User model
│   │   │   ├── users.schema.ts       ← Zod: SignupBody · LoginBody · UpdateMeBody
│   │   │   └── users.types.ts        ← SafeUser · TokenPayload · AuthResponse
│   │   │
│   │   ├── events/                   ← post, browse, detail, edit, delete events
│   │   │   ├── events.routes.ts      ← GET /events · POST /events
│   │   │   │                         ← GET /events/:id · PATCH /events/:id
│   │   │   │                         ← DELETE /events/:id · POST /events/:id/share
│   │   │   ├── events.controller.ts  ← request parsing · auth guard · reply shaping
│   │   │   ├── events.service.ts     ← create · plug score calc · cache invalidation
│   │   │   ├── events.repository.ts  ← findMany (with filters) · findUnique · create · update · delete
│   │   │   ├── events.schema.ts      ← Zod: CreateEventBody · UpdateEventBody · EventQueryParams
│   │   │   └── events.types.ts       ← EventWithCampus · PlugScoreInput · EventFilters
│   │   │
│   │   ├── rsvp/                     ← niko hii — toggle attend/unattend
│   │   │   ├── rsvp.routes.ts        ← POST /events/:id/rsvp · DELETE /events/:id/rsvp
│   │   │   ├── rsvp.controller.ts
│   │   │   ├── rsvp.service.ts       ← upsert toggle · recalculate plug score
│   │   │   ├── rsvp.repository.ts    ← upsert/delete Rsvp · count per event
│   │   │   ├── rsvp.schema.ts
│   │   │   └── rsvp.types.ts         ← RsvpStatus · RsvpWithUser
│   │   │
│   │   ├── campuses/                 ← seeded list of Kenyan universities
│   │   │   ├── campuses.routes.ts    ← GET /campuses · GET /campuses/:id/events
│   │   │   ├── campuses.controller.ts
│   │   │   ├── campuses.service.ts   ← returns from Redis cache (24hr TTL)
│   │   │   ├── campuses.repository.ts
│   │   │   ├── campuses.schema.ts
│   │   │   └── campuses.types.ts     ← Campus · CampusWithEventCount
│   │   │
│   │   └── uploads/                  ← event poster image upload
│   │       ├── uploads.routes.ts     ← POST /uploads/image
│   │       ├── uploads.controller.ts ← multipart parse · validate · forward
│   │       ├── uploads.service.ts    ← Cloudinary upload · return URL + public_id
│   │       └── uploads.schema.ts     ← max size 5MB · mime: image/jpeg image/png image/webp
│   │
│   ├── plugins/                      ← registered once at Fastify startup
│   │   ├── db.ts                     ← Prisma client singleton (fastify.prisma)
│   │   ├── redis.ts                  ← ioredis client + get/set/del/expire helpers
│   │   ├── jwt.ts                    ← @fastify/jwt: sign · verify · refresh token rotation
│   │   ├── cors.ts                   ← allowed origins from env
│   │   ├── multipart.ts              ← @fastify/multipart: limits, file handling
│   │   └── rateLimit.ts              ← @fastify/rate-limit: 60 req/min, backed by Redis
│   │
│   ├── middleware/
│   │   ├── authenticate.ts           ← onRequest hook: verify JWT → set req.user
│   │   └── optionalAuth.ts           ← attach user if token present, skip if absent
│   │
│   ├── utils/
│   │   ├── plugScore.ts              ← score = (rsvps×3 + shares×2) / hoursOld
│   │   ├── cacheKeys.ts              ← campus:{id}:feed · event:{id} · trending:global · campuses:list
│   │   ├── errors.ts                 ← reply({ error, code, status }) helper
│   │   └── pagination.ts             ← cursor/offset helpers reused by any module
│   │
│   └── app.ts                        ← build Fastify instance · register plugins · register routes
│
├── prisma/
│   ├── schema.prisma                 ← full data model
│   └── seed/
│       └── campuses.ts               ← seed 20+ Kenyan universities
│
├── server.ts                         ← entry point — app.listen(PORT)
├── tsconfig.json
└── package.json
```

### Backend layer responsibilities

| Layer | File | Responsibility | Imports |
|---|---|---|---|
| Routes | `*.routes.ts` | Register endpoints, attach middleware | controller, schemas |
| Controller | `*.controller.ts` | Parse request, call service, shape reply | service, types |
| Service | `*.service.ts` | Business logic, orchestration, cache ops | repository, utils, redis |
| Repository | `*.repository.ts` | All Prisma/DB queries — only file touching Prisma | prisma client |
| Schema | `*.schema.ts` | Zod request/response validation | zod |
| Types | `*.types.ts` | Module-local TypeScript interfaces | @komrade/types |

---

## 8. Database Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id           String   @id @default(uuid())
  name         String
  email        String   @unique
  phone        String?
  passwordHash String
  campusId     String
  campus       Campus   @relation(fields: [campusId], references: [id])
  events       Event[]  @relation("organiser")
  rsvps        Rsvp[]
  refreshToken String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("users")
}

model Campus {
  id       String  @id @default(uuid())
  name     String
  slug     String  @unique
  location String
  logoUrl  String?
  users    User[]
  events   Event[]

  @@map("campuses")
}

model Event {
  id           String        @id @default(uuid())
  title        String
  description  String
  campusId     String
  campus       Campus        @relation(fields: [campusId], references: [id])
  organiserId  String
  organiser    User          @relation("organiser", fields: [organiserId], references: [id])
  category     EventCategory
  date         DateTime
  endDate      DateTime?
  venue        String
  entryType    EntryType
  price        Float?
  mpesaDetails String?
  posterUrl    String?
  posterPublicId String?
  isInterCampo Boolean       @default(false)
  plugScore    Float         @default(0)
  shareCount   Int           @default(0)
  status       EventStatus   @default(UPCOMING)
  rsvps        Rsvp[]
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  @@map("events")
}

model Rsvp {
  id        String   @id @default(uuid())
  userId    String
  eventId   String
  user      User     @relation(fields: [userId], references: [id])
  event     Event    @relation(fields: [eventId], references: [id])
  isSolo    Boolean  @default(false)
  createdAt DateTime @default(now())

  @@unique([userId, eventId])
  @@map("rsvps")
}

enum EventCategory {
  BASH
  TECH_HACKATHON
  CAREER_TALK
  CULTURAL_NIGHT
  SPORTS
  COMEDY_NIGHT
  OPEN_MIC
  CAMPUS_WORSHIP
  FOOD_FESTIVAL
  INTER_CAMPO
  STUDENT_POLITICS
  OTHER
}

enum EntryType {
  FREE
  PAID
  FREE_FOOD
  MCHANGA
  BYOB
}

enum EventStatus {
  UPCOMING
  HAPPENING_NOW
  PAST
  CANCELLED
}
```

---

## 9. Redis Caching Strategy

| Cache key | TTL | Invalidated when |
|---|---|---|
| `campus:{id}:feed` | 3 minutes | New event posted to that campus |
| `event:{id}` | 2 minutes | RSVP toggled or share incremented |
| `campuses:list` | 24 hours | Admin adds a campus (rare) |
| `trending:global` | 5 minutes | Any RSVP or share event fires |
| `ratelimit:{ip}` | 15 minutes | Rolling window — managed by @fastify/rate-limit |

**Never cached:** auth endpoints, RSVP write operations, user profile reads, admin operations.

---

## 10. API Endpoints

### Auth — `/auth`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/signup` | Public | Register new user, returns tokens |
| POST | `/auth/login` | Public | Login, returns access + refresh tokens |
| POST | `/auth/refresh` | Public | Exchange refresh token for new access token |
| POST | `/auth/logout` | Required | Invalidate refresh token |

### Users — `/users`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/me` | Required | Get current user profile |
| PATCH | `/me` | Required | Update name, phone |

### Events — `/events`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/events` | Optional | List events — query: campusId, category, entryType, date, page |
| POST | `/events` | Required | Create event (Weka Event) |
| GET | `/events/:id` | Optional | Get event detail |
| PATCH | `/events/:id` | Required (owner) | Update event |
| DELETE | `/events/:id` | Required (owner) | Delete event |
| POST | `/events/:id/share` | Optional | Increment share count |

### RSVPs — nested under events

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/events/:id/rsvp` | Required | RSVP to event (Niko Hii) |
| DELETE | `/events/:id/rsvp` | Required | Cancel RSVP |
| GET | `/events/:id/rsvps` | Optional | List attendees for event |

### Campuses — `/campuses`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/campuses` | Public | List all campuses (cached 24hr) |
| GET | `/campuses/:id/events` | Optional | Events for a specific campus |

### Uploads — `/uploads`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/uploads/image` | Required | Upload event poster, returns Cloudinary URL |

### Trending — `/trending`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/trending` | Optional | Top 10 events cross-campus by Plug Score |

---

## 11. Docker Setup

### `infra/docker-compose.yml` — local development

```yaml
version: "3.9"

services:

  postgres:
    image: postgres:16-alpine
    container_name: komrade_postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: ${POSTGRES_USER:-komrade}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-komrade_secret}
      POSTGRES_DB: ${POSTGRES_DB:-komrade_plug}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER:-komrade}"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: komrade_redis
    restart: unless-stopped
    command: redis-server --requirepass ${REDIS_PASSWORD:-redis_secret}
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "--pass", "${REDIS_PASSWORD:-redis_secret}", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  api:
    build:
      context: ../apps/api
      dockerfile: ../../infra/Dockerfile.api
      target: development
    container_name: komrade_api
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    environment:
      NODE_ENV: development
      DATABASE_URL: postgresql://${POSTGRES_USER:-komrade}:${POSTGRES_PASSWORD:-komrade_secret}@postgres:5432/${POSTGRES_DB:-komrade_plug}
      REDIS_URL: redis://:${REDIS_PASSWORD:-redis_secret}@redis:6379
      JWT_SECRET: ${JWT_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
      CLOUDINARY_CLOUD_NAME: ${CLOUDINARY_CLOUD_NAME}
      CLOUDINARY_API_KEY: ${CLOUDINARY_API_KEY}
      CLOUDINARY_API_SECRET: ${CLOUDINARY_API_SECRET}
      PORT: 4000
    ports:
      - "4000:4000"
    volumes:
      - ../apps/api:/app
      - /app/node_modules
    command: npm run dev

volumes:
  postgres_data:
  redis_data:
```

### `infra/Dockerfile.api`

```dockerfile
FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache openssl

# ── development ──────────────────────────────────────────
FROM base AS development
COPY package*.json ./
RUN npm install
COPY . .
RUN npx prisma generate
EXPOSE 4000
CMD ["npm", "run", "dev"]

# ── builder ───────────────────────────────────────────────
FROM base AS builder
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

# ── production ────────────────────────────────────────────
FROM base AS production
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
RUN npx prisma generate
EXPOSE 4000
CMD ["node", "dist/server.js"]
```

### Local development commands

```bash
# Start all services (Postgres + Redis + API)
docker compose -f infra/docker-compose.yml up -d

# Run Prisma migrations
docker compose -f infra/docker-compose.yml exec api npx prisma migrate dev

# Seed campuses
docker compose -f infra/docker-compose.yml exec api npx ts-node prisma/seed/campuses.ts

# View API logs
docker compose -f infra/docker-compose.yml logs -f api

# Stop all services
docker compose -f infra/docker-compose.yml down

# Stop and remove volumes (full reset)
docker compose -f infra/docker-compose.yml down -v

# Access Postgres CLI
docker compose -f infra/docker-compose.yml exec postgres psql -U komrade -d komrade_plug

# Access Redis CLI
docker compose -f infra/docker-compose.yml exec redis redis-cli -a redis_secret
```

---

## 12. Environment Variables

### `infra/.env.example`

```env
# ── Postgres ─────────────────────────────────────────────
POSTGRES_USER=komrade
POSTGRES_PASSWORD=your_strong_password_here
POSTGRES_DB=komrade_plug

# ── API ──────────────────────────────────────────────────
DATABASE_URL=postgresql://komrade:your_strong_password_here@localhost:5432/komrade_plug
REDIS_URL=redis://:your_redis_password@localhost:6379
PORT=4000
NODE_ENV=development

# ── Auth ─────────────────────────────────────────────────
JWT_SECRET=your_jwt_secret_min_32_chars
JWT_REFRESH_SECRET=your_refresh_secret_min_32_chars
JWT_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# ── Cloudinary ───────────────────────────────────────────
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# ── Redis (local Docker) ─────────────────────────────────
REDIS_PASSWORD=redis_secret

# ── Frontend (apps/web/.env.local) ───────────────────────
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 13. Deployment Targets

### Frontend → Vercel

- Connect GitHub repo to Vercel
- Root directory: `apps/web`
- Build command: `npm run build`
- Set `NEXT_PUBLIC_API_URL` to production API URL
- Auto-deploys on push to `main`
- Preview deploys on every pull request

### Backend → Fly.io

```toml
# apps/api/fly.toml
app = "komrade-plug-api"
primary_region = "jnb"  # Johannesburg — closest to Kenya

[build]
  dockerfile = "../../infra/Dockerfile.api"
  target = "production"

[http_service]
  internal_port = 4000
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true

[[vm]]
  memory = "512mb"
  cpu_kind = "shared"
  cpus = 1
```

### Database → Supabase (free tier)

- Create project at supabase.com
- Copy connection string to `DATABASE_URL`
- Enable connection pooling (PgBouncer) for production

### Cache → Upstash Redis (free tier)

- Create database at upstash.com
- Copy Redis URL to `REDIS_URL`
- Enable TLS

---

## 14. Implementation Checklist

Use this to confirm everything is implemented before calling the MVP done.

### Infrastructure
- [ ] Monorepo initialised with npm workspaces
- [ ] `packages/types` with shared enums and interfaces
- [ ] `packages/utils` with plugScore, slugify, date helpers
- [ ] `packages/config` with shared tsconfig and eslint
- [ ] `infra/docker-compose.yml` running Postgres + Redis + API
- [ ] `infra/Dockerfile.api` with dev + builder + production stages
- [ ] `.env.example` committed with all required keys
- [ ] `.gitignore` excludes all `.env` files

### Database
- [ ] `prisma/schema.prisma` with all models (User, Campus, Event, Rsvp)
- [ ] All enums defined (EventCategory, EntryType, EventStatus)
- [ ] Migrations run successfully (`prisma migrate dev`)
- [ ] Campus seed data loaded (20+ Kenyan universities)
- [ ] Prisma client generated

### Backend — modules/users
- [ ] `users.routes.ts` — POST /auth/signup, /auth/login, /auth/refresh, /auth/logout
- [ ] `users.controller.ts` — request parsing and response shaping
- [ ] `users.service.ts` — bcrypt hash, JWT sign, refresh token rotation
- [ ] `users.repository.ts` — createUser, findByEmail, findById, updateRefreshToken
- [ ] `users.schema.ts` — Zod schemas for all endpoints
- [ ] `users.types.ts` — SafeUser, TokenPayload, AuthResponse
- [ ] GET /me and PATCH /me endpoints working

### Backend — modules/events
- [ ] `events.routes.ts` — all 6 endpoints registered
- [ ] `events.controller.ts` — auth guards on POST, PATCH, DELETE
- [ ] `events.service.ts` — plug score calculation on create/update
- [ ] `events.repository.ts` — findMany with campusId, category, entryType, date filters
- [ ] `events.schema.ts` — CreateEventBody with all required fields
- [ ] Cache invalidation on POST/PATCH/DELETE
- [ ] Share count increment endpoint

### Backend — modules/rsvp
- [ ] Toggle RSVP (upsert on POST, delete on DELETE)
- [ ] Plug score recalculation after RSVP change
- [ ] Cache invalidation for `event:{id}` and `campus:{id}:feed`
- [ ] Unique constraint respected (no duplicate RSVPs)

### Backend — modules/campuses
- [ ] GET /campuses returns cached list
- [ ] GET /campuses/:id/events returns paginated events
- [ ] 24hr TTL cache working

### Backend — modules/uploads
- [ ] Multipart form data parsing
- [ ] File size limit (5MB) enforced
- [ ] MIME type validation (jpeg, png, webp only)
- [ ] Cloudinary upload working, returns URL

### Backend — plugins
- [ ] `db.ts` — Prisma singleton registered as fastify decorator
- [ ] `redis.ts` — ioredis connected, get/set/del helpers working
- [ ] `jwt.ts` — sign access token (15m) + refresh token (7d)
- [ ] `cors.ts` — frontend origin whitelisted
- [ ] `rateLimit.ts` — 60 req/min per IP, Redis-backed

### Backend — middleware
- [ ] `authenticate.ts` — JWT verification, req.user populated
- [ ] `optionalAuth.ts` — attaches user if present, graceful skip

### Backend — utils
- [ ] `plugScore.ts` — formula implemented and tested
- [ ] `cacheKeys.ts` — all key templates in one place
- [ ] `errors.ts` — standardised error format
- [ ] `pagination.ts` — cursor pagination working

### Frontend — features/auth
- [ ] LoginForm renders, submits, handles errors
- [ ] SignupForm with campus picker (fetches /campuses)
- [ ] `useLogin.ts` — mutation, token storage, redirect
- [ ] `useSignup.ts` — mutation, campus selection, redirect
- [ ] Tokens stored securely (httpOnly cookie preferred or memory store)
- [ ] `authStore.ts` — Zustand state populated on login
- [ ] `login.css` + `signup.css` created

### Frontend — features/events
- [ ] `EventCard.tsx` shows title, campus, date, Plug Score badge, entry tags, RSVP count
- [ ] `EventDetail.tsx` shows full event info + WhatsApp share + RSVP button
- [ ] `WekeEventForm.tsx` — all fields, image upload, category + entry type selectors
- [ ] `HappeningNow.tsx` — banner for today's events
- [ ] `useEvents.ts` — SWR fetch, create mutation, delete mutation
- [ ] `useRsvp.ts` — optimistic toggle, rollback on error
- [ ] All CSS files created

### Frontend — features/feed
- [ ] `CampusFeed.tsx` — fetches events for user's campus
- [ ] `FilterBar.tsx` — category, date, entry type filters update `filterStore`
- [ ] `TrendingBar.tsx` — horizontal strip of top events cross-campus
- [ ] `useFeed.ts` — SWR with filter params from store

### Frontend — features/shared
- [ ] `PlugScoreBadge.tsx` — Blazing/Growing/Chill with colour coding
- [ ] `WhatsAppShare.tsx` — generates `wa.me` URL and opens on tap
- [ ] `EntryTags.tsx` — pill badges per entry type
- [ ] `RsvpButton.tsx` — "Niko Hii" with optimistic count update

### Frontend — lib
- [ ] `lib/api.ts` — Axios instance, base URL from env, request interceptor attaches token, response interceptor handles 401 refresh
- [ ] `lib/auth.ts` — store/retrieve/clear tokens
- [ ] `lib/utils.ts` — date formatter (e.g. "Sat 24 May, 7pm"), whatsapp URL builder

### Frontend — store
- [ ] `authStore.ts` — user, accessToken, isAuthenticated, login(), logout()
- [ ] `filterStore.ts` — activeCampus, category, date, entryType, reset()

### Quality
- [ ] All files under 500 lines
- [ ] TypeScript strict mode — no `any` types
- [ ] All API requests validated by Zod schemas
- [ ] No Prisma calls outside `*.repository.ts` files
- [ ] Environment variables validated on startup (Zod or envalid)
- [ ] 404 and 500 error pages on frontend
- [ ] Loading and error states on all data-fetching components
- [ ] Mobile responsive (Tailwind responsive prefixes)
- [ ] WhatsApp share tested on mobile

---

*Komrade Plug — built for Kenyan comrades, ready to scale.*