# ProConnect — Professional Networking Platform Blueprint

> A next-generation professional networking platform with AI-driven career guidance, integrated portfolio showcases, gamification, and community-building tools.

---

## Table of Contents

1. [Core Features](#1-core-features)
2. [User Workflows](#2-user-workflows)
3. [Technical Architecture](#3-technical-architecture)
4. [Database Schema Design](#4-database-schema-design)
5. [API Design](#5-api-design)
6. [AI/ML Pipeline](#6-aiml-pipeline)
7. [Differentiators from LinkedIn](#7-differentiators-from-linkedin)
8. [Scalability Considerations](#8-scalability-considerations)
9. [Security & Compliance](#9-security--compliance)
10. [DevOps & Infrastructure](#10-devops--infrastructure)
11. [Project Structure](#11-project-structure)
12. [Milestones & Roadmap](#12-milestones--roadmap)

---

## 1. Core Features

### 1.1 User Profiles

| Feature | Description |
|---|---|
| **Personal Info** | Name, headline, summary, location, contact info, profile photo, banner image |
| **Work Experience** | Job titles, companies, durations, descriptions, media attachments |
| **Education** | Degrees, institutions, dates, honors, coursework |
| **Certifications** | Platform-issued and external certifications with verification links |
| **Skills** | Taggable skills with endorsement counts and proficiency levels (beginner → expert) |
| **Endorsements** | Peer endorsements on specific skills with credibility weighting |
| **Recommendations** | Written testimonials from connections (given & received) |
| **Portfolio Uploads** | Documents (PDF, DOCX), code repositories (GitHub integration), media (images, videos, design files), project case studies |
| **Profile Completeness** | Gamified progress bar with suggestions to improve visibility |
| **Verification Badges** | Email, phone, identity, and employer verification tiers |

### 1.2 Networking Tools

| Feature | Description |
|---|---|
| **Connection Requests** | Send/receive with optional personalized notes; 3-tier system (1st, 2nd, 3rd degree) |
| **Follow Mode** | Follow without connecting for public content updates |
| **Approvals** | Accept, decline, or defer connection requests with smart categorization |
| **Direct Messaging** | Real-time 1:1 chat with read receipts, typing indicators, file sharing, voice notes |
| **Group Messaging** | Threaded group conversations with admin controls and pinning |
| **AI Connection Suggestions** | ML-powered recommendations based on industry, skills, mutual connections, career goals |
| **Introduction Requests** | Ask mutual connections for warm introductions |
| **Networking Events** | Virtual and in-person event RSVP with attendee matching |

### 1.3 Content Sharing

| Feature | Description |
|---|---|
| **Posts** | Text, images, videos, documents, polls, code snippets with syntax highlighting |
| **Articles** | Long-form rich-text editor with SEO metadata, cover images, and reading time |
| **Updates** | Status updates (career changes, milestones, achievements) with auto-templates |
| **Engagement** | Likes (with reaction types: 👍 Insightful, ❤️ Love, 🎉 Celebrate, 🤔 Curious, 💡 Idea), comments (threaded), shares, bookmarks |
| **Hashtags** | Followable hashtags with trending topic feeds |
| **Mentions** | @-mention users and companies with notification triggers |
| **Trending Topics** | Algorithmically curated + editorially managed trending section |
| **Content Scheduling** | Schedule posts for optimal engagement times (AI-suggested) |
| **Newsletter** | Subscribe-based newsletter feature for thought leaders |

### 1.4 Job Portal

| Feature | Description |
|---|---|
| **Job Postings** | Rich job descriptions with company info, salary ranges, benefits, remote/hybrid tags |
| **Smart Job Matching** | AI-driven matching based on skills, experience, preferences, location, salary expectations |
| **Application Tracking** | Applicant dashboard: Applied → Viewed → Shortlisted → Interview → Offer → Rejected |
| **Recruiter Dashboard** | ATS-lite: candidate pipeline, bulk actions, filters, notes, team collaboration |
| **Easy Apply** | One-click apply with saved profile data; custom application forms |
| **Salary Insights** | Anonymous crowd-sourced salary data by role, company, and location |
| **Job Alerts** | Custom alerts by keyword, location, company, job type |
| **Company Pages** | Company profiles with reviews, culture info, open positions, employee count |
| **Referral System** | Employees can refer connections; referral tracking and rewards |

### 1.5 Groups & Communities

| Feature | Description |
|---|---|
| **Industry Groups** | Topic-specific groups (public, private, invite-only) with moderation tools |
| **Events** | Virtual meetups, webinars, conferences with calendar integration |
| **Forums** | Q&A-style threaded discussions with upvoting and accepted answers |
| **Polls** | Single/multi-choice polls with real-time results and analytics |
| **Knowledge Spaces** | Curated resource libraries within groups (wikis, pinned resources) |
| **Mentorship Matching** | AI-matched mentor-mentee pairing based on goals and expertise |
| **Community Guidelines** | Auto-moderation with AI content filtering + human moderator tools |

### 1.6 Learning Hub

| Feature | Description |
|---|---|
| **Courses** | Video-based courses with quizzes, assignments, and completion certificates |
| **Webinars** | Live sessions with Q&A, recording, and replay |
| **Certifications** | Platform-issued verified certificates displayed on profiles |
| **AI Skill Gap Analysis** | Compare current skills vs. target role requirements; suggest courses |
| **Personalized Learning Paths** | AI-generated roadmaps based on career goals and current skills |
| **Content Creators** | Allow experts to publish courses and earn revenue (revenue share model) |
| **Progress Tracking** | Dashboard showing courses in progress, completed, and time invested |
| **Micro-learning** | Bite-sized daily lessons (5-10 mins) delivered via notifications |

### 1.7 Analytics & Insights

| Feature | Description |
|---|---|
| **Profile Views** | Who viewed your profile (anonymized for free tier, full for premium) |
| **Engagement Stats** | Post reach, impressions, clicks, engagement rate over time |
| **Career Growth Tracking** | Skills growth, network growth, endorsement trends over months |
| **Company Page Insights** | Follower demographics, post performance, talent pipeline analytics |
| **Search Appearances** | How often you appear in search results and for which keywords |
| **Content Performance** | A/B insights on best posting times, content types, and topics |
| **Industry Benchmarks** | Compare your profile metrics against industry peers |

---

## 2. User Workflows

### 2.1 Authentication Flow

```
┌─────────────────────────────────────────────────────────┐
│                    Authentication                        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐    ┌──────────┐    ┌──────────────────┐  │
│  │  Sign Up  │    │  Log In   │    │  Forgot Password │  │
│  └─────┬────┘    └─────┬────┘    └────────┬─────────┘  │
│        │               │                  │             │
│        ▼               ▼                  ▼             │
│  ┌──────────────────────────────────────────────┐      │
│  │  Methods: Email/Password │ Google │ GitHub │  │      │
│  │           Microsoft │ Apple │ SSO (SAML)    │  │      │
│  └──────────────────────┬───────────────────────┘      │
│                         │                               │
│                         ▼                               │
│              ┌──────────────────┐                       │
│              │  MFA Verification │                       │
│              │  (TOTP / SMS /    │                       │
│              │   Authenticator)  │                       │
│              └────────┬─────────┘                       │
│                       │                                 │
│                       ▼                                 │
│              ┌──────────────────┐                       │
│              │  Email Verified?  │──No──▶ Verify Email   │
│              └────────┬─────────┘                       │
│                       │ Yes                             │
│                       ▼                                 │
│              ┌──────────────────┐                       │
│              │  Onboarding Flow  │                       │
│              └──────────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Profile Creation & Editing

```
Onboarding (Step-by-Step Wizard):
1. Upload photo + add name, headline
2. Add current position + company
3. Add education
4. Select 5+ skills from suggestions
5. Import connections (email, phone contacts)
6. Follow suggested companies + people
7. Set career goals + interests
8. Profile review + publish

Ongoing Editing:
- Each section independently editable
- Drag-and-drop reordering of sections
- Visibility controls per section (public, connections only, private)
- Version history for key fields
```

### 2.3 Job Application Workflow

```
Candidate Flow:
┌──────────┐   ┌──────────────┐   ┌──────────────┐   ┌───────────┐
│ Discover  │──▶│ View Details  │──▶│ Easy Apply /  │──▶│  Track    │
│   Jobs    │   │ + Match Score │   │ Custom Form   │   │  Status   │
└──────────┘   └──────────────┘   └──────────────┘   └───────────┘
     │                                                       │
     ▼                                                       ▼
 Save Job                                             ┌─────────────┐
 Set Alert                                            │ Applied      │
                                                      │ Viewed       │
                                                      │ Shortlisted  │
                                                      │ Interview    │
                                                      │ Offer/Reject │
                                                      └─────────────┘
```

### 2.4 Recruiter Workflow

```
Recruiter Flow:
┌───────────────┐   ┌──────────────┐   ┌───────────────┐
│ Create Job     │──▶│ Review Apps   │──▶│ Shortlist &    │
│ Posting        │   │ (AI-ranked)   │   │ Schedule       │
└───────────────┘   └──────────────┘   └───────────────┘
                                              │
                    ┌──────────────┐           ▼
                    │ Talent Search │   ┌───────────────┐
                    │ (Filters +    │   │ Interview +    │
                    │  AI Suggest)  │   │ Offer Pipeline │
                    └──────────────┘   └───────────────┘
                                              │
                                              ▼
                                       ┌───────────────┐
                                       │ Analytics      │
                                       │ Dashboard      │
                                       └───────────────┘
```

### 2.5 Content & Engagement Workflow

```
Create Content:
┌───────────┐   ┌──────────────┐   ┌──────────────┐
│ Compose    │──▶│ Add Media /   │──▶│ Publish /     │
│ Post/      │   │ Tags / Polls  │   │ Schedule      │
│ Article    │   │ / Mentions    │   │               │
└───────────┘   └──────────────┘   └──────┬───────┘
                                          │
                                          ▼
                                   ┌──────────────┐
                                   │ Feed Algorithm │
                                   │ distributes to │
                                   │ connections +   │
                                   │ followers       │
                                   └──────┬───────┘
                                          │
                                          ▼
                                   ┌──────────────┐
                                   │ Engagement:    │
                                   │ Like, Comment, │
                                   │ Share, Bookmark │
                                   └──────────────┘
```

### 2.6 Group & Discussion Workflow

```
┌──────────────┐   ┌──────────────┐   ┌──────────────────┐
│ Browse /      │──▶│ Join Group    │──▶│ Participate:      │
│ Search Groups │   │ (Open or      │   │ • Post questions  │
│               │   │  Request)     │   │ • Answer threads  │
└──────────────┘   └──────────────┘   │ • Vote on polls   │
                                       │ • Share resources  │
                                       │ • RSVP to events  │
                                       └──────────────────┘
```

---

## 3. Technical Architecture

### 3.1 High-Level Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────────┐
│                           CLIENTS                                    │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │
│  │ Web App   │  │ Mobile App   │  │ Desktop PWA  │  │ Admin Panel│  │
│  │ (Next.js) │  │ (React       │  │              │  │ (Internal) │  │
│  │           │  │  Native)     │  │              │  │            │  │
│  └─────┬────┘  └──────┬───────┘  └──────┬───────┘  └─────┬──────┘  │
└────────┼───────────────┼────────────────┼─────────────────┼──────────┘
         │               │                │                 │
         ▼               ▼                ▼                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        CDN (Cloudflare)                              │
│              Static Assets + Edge Caching + DDoS Protection          │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                     API GATEWAY (Kong / NGINX)                       │
│         Rate Limiting │ Auth │ Routing │ Load Balancing               │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         ▼                       ▼                       ▼
┌────────────────┐   ┌────────────────┐   ┌────────────────────────┐
│  REST APIs     │   │  GraphQL       │   │  WebSocket Server      │
│  (Express/     │   │  Gateway       │   │  (Socket.io / WS)      │
│   NestJS)      │   │  (Apollo       │   │  Real-time: chat,      │
│                │   │   Federation)  │   │  notifications, feed   │
└───────┬────────┘   └───────┬────────┘   └───────────┬────────────┘
        │                    │                        │
        ▼                    ▼                        ▼
┌──────────────────────────────────────────────────────────────────────┐
│                      MICROSERVICES LAYER                             │
│                     (Kubernetes / Docker)                             │
│                                                                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ User     │ │ Content  │ │ Job      │ │ Messaging│ │ Notifi-  │  │
│  │ Service  │ │ Service  │ │ Service  │ │ Service  │ │ cation   │  │
│  │          │ │          │ │          │ │          │ │ Service  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ Search   │ │ Analytics│ │ Learning │ │ Group    │ │ AI/ML    │  │
│  │ Service  │ │ Service  │ │ Service  │ │ Service  │ │ Service  │  │
│  │          │ │          │ │          │ │          │ │ (Python) │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                            │
│  │ Media    │ │ Payment  │ │ Admin    │                            │
│  │ Service  │ │ Service  │ │ Service  │                            │
│  └──────────┘ └──────────┘ └──────────┘                            │
│                                                                      │
│         Inter-service Communication: gRPC + Kafka Event Bus          │
└──────────────────────────────────────────────────────────────────────┘
         │               │                │                 │
         ▼               ▼                ▼                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                                    │
│                                                                      │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌──────────────────┐  │
│  │ PostgreSQL │ │ MongoDB    │ │ Redis      │ │ ElasticSearch    │  │
│  │ (Primary   │ │ (Content,  │ │ (Cache,    │ │ (Full-text       │  │
│  │  relational│ │  messages, │ │  sessions, │ │  search, job     │  │
│  │  data)     │ │  activity) │ │  feeds)    │ │  matching)       │  │
│  └────────────┘ └────────────┘ └────────────┘ └──────────────────┘  │
│                                                                      │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐                      │
│  │ S3 / Blob  │ │ Neo4j      │ │ ClickHouse │                      │
│  │ (Media     │ │ (Graph DB  │ │ (Analytics │                      │
│  │  storage)  │ │  for       │ │  OLAP)     │                      │
│  │            │ │  network)  │ │            │                      │
│  └────────────┘ └────────────┘ └────────────┘                      │
└──────────────────────────────────────────────────────────────────────┘
```

### 3.2 Frontend Architecture

```
Tech Stack:
├── Framework:        Next.js 14+ (App Router, SSR, ISR, RSC)
├── Language:         TypeScript
├── Styling:          TailwindCSS + shadcn/ui component library
├── State Management: Zustand (client) + TanStack Query (server state)
├── Forms:            React Hook Form + Zod validation
├── Real-time:        Socket.io client
├── Rich Text:        TipTap editor (articles, posts)
├── Charts:           Recharts / Visx
├── Testing:          Vitest + React Testing Library + Playwright (E2E)
├── PWA:              next-pwa (service worker, offline support)
└── Mobile:           React Native (shared business logic via monorepo)
```

**Frontend Directory Structure:**

```
apps/
├── web/                          # Next.js web application
│   ├── app/
│   │   ├── (auth)/               # Auth routes (login, signup, forgot-password)
│   │   ├── (main)/               # Authenticated layout
│   │   │   ├── feed/             # Home feed
│   │   │   ├── profile/[id]/     # User profiles
│   │   │   ├── jobs/             # Job portal
│   │   │   ├── messaging/        # Chat & messaging
│   │   │   ├── network/          # My network, suggestions
│   │   │   ├── groups/           # Groups & communities
│   │   │   ├── learning/         # Learning hub
│   │   │   ├── notifications/    # Notification center
│   │   │   └── settings/         # Account settings
│   │   ├── api/                  # Next.js API routes (BFF)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/                   # Shared UI primitives (Button, Input, Modal…)
│   │   ├── feed/                 # Feed-specific components
│   │   ├── profile/              # Profile components
│   │   ├── jobs/                 # Job portal components
│   │   ├── messaging/            # Chat components
│   │   └── common/               # Header, Sidebar, Footer, etc.
│   ├── hooks/                    # Custom React hooks
│   ├── lib/                      # Utilities, API clients, constants
│   ├── stores/                   # Zustand stores
│   └── styles/                   # Global styles, Tailwind config
│
├── mobile/                       # React Native app
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── navigation/
│   │   └── services/
│   └── app.json
│
└── admin/                        # Internal admin dashboard
    └── ...
```

### 3.3 Backend Architecture (Microservices)

```
Tech Stack:
├── Runtime:            Node.js 20+ (LTS)
├── Framework:          NestJS (modular, decorator-based, DI)
├── Language:           TypeScript
├── API Styles:         REST + GraphQL (Apollo Federation 2)
├── Inter-service:      gRPC (Protocol Buffers) + Kafka (async events)
├── Auth:               Passport.js (OAuth 2.0, JWT, SAML for SSO)
├── Validation:         class-validator + class-transformer
├── ORM:                Prisma (PostgreSQL) + Mongoose (MongoDB)
├── Task Queues:        BullMQ (Redis-backed job queues)
├── File Upload:        Multer → S3/Cloud Storage
├── Testing:            Jest + Supertest (integration) + k6 (load)
└── Documentation:      Swagger/OpenAPI auto-generated
```

**Microservices Breakdown:**

| Service | Responsibility | Primary DB | Communication |
|---|---|---|---|
| **User Service** | Profiles, auth, connections, settings | PostgreSQL + Neo4j | REST + gRPC |
| **Content Service** | Posts, articles, comments, reactions | MongoDB + ElasticSearch | REST + Kafka |
| **Job Service** | Listings, applications, recruiter tools | PostgreSQL + ElasticSearch | REST + gRPC |
| **Messaging Service** | DMs, group chat, read receipts | MongoDB + Redis | WebSocket + Kafka |
| **Notification Service** | Push, email, in-app, SMS | MongoDB + Redis | Kafka consumer |
| **Search Service** | Full-text search, autocomplete, filters | ElasticSearch | REST |
| **Analytics Service** | Profile views, engagement, dashboards | ClickHouse + Redis | Kafka consumer |
| **Learning Service** | Courses, progress, certificates | PostgreSQL + MongoDB | REST + gRPC |
| **Group Service** | Groups, forums, events, polls | PostgreSQL + MongoDB | REST + Kafka |
| **AI/ML Service** | Recommendations, matching, NLP | Python (FastAPI) | gRPC + Kafka |
| **Media Service** | Upload, resize, transcode, CDN URLs | S3/Blob + PostgreSQL | REST |
| **Payment Service** | Subscriptions, premium, creator payouts | PostgreSQL | REST + Kafka |
| **Admin Service** | Moderation, reports, system config | PostgreSQL | REST (internal) |

**Backend Directory Structure:**

```
services/
├── user-service/
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/           # Login, signup, OAuth, MFA, JWT
│   │   │   ├── profile/        # CRUD, portfolio, skills
│   │   │   ├── connection/     # Requests, approvals, graph queries
│   │   │   └── settings/       # Privacy, notifications, preferences
│   │   ├── common/             # Guards, interceptors, decorators
│   │   ├── config/             # Environment config
│   │   ├── prisma/             # Schema + migrations
│   │   └── main.ts
│   ├── proto/                  # gRPC protocol buffer definitions
│   ├── test/
│   ├── Dockerfile
│   └── package.json
│
├── content-service/
│   ├── src/modules/
│   │   ├── post/
│   │   ├── article/
│   │   ├── comment/
│   │   ├── reaction/
│   │   └── feed/               # Feed generation + ranking algorithm
│   └── ...
│
├── job-service/
│   ├── src/modules/
│   │   ├── listing/
│   │   ├── application/
│   │   ├── recruiter/
│   │   ├── company/
│   │   └── salary-insight/
│   └── ...
│
├── messaging-service/
│   ├── src/modules/
│   │   ├── conversation/
│   │   ├── message/
│   │   ├── presence/           # Online/offline status
│   │   └── gateway/            # WebSocket gateway
│   └── ...
│
├── notification-service/
│   ├── src/
│   │   ├── channels/           # Email, push, SMS, in-app
│   │   ├── templates/          # Notification templates
│   │   └── consumers/          # Kafka event consumers
│   └── ...
│
├── ai-service/                 # Python microservice
│   ├── app/
│   │   ├── routers/
│   │   │   ├── recommendations.py
│   │   │   ├── job_matching.py
│   │   │   ├── skill_analysis.py
│   │   │   ├── feed_ranking.py
│   │   │   └── content_moderation.py
│   │   ├── models/             # ML model definitions
│   │   ├── services/           # Business logic
│   │   ├── utils/
│   │   └── main.py             # FastAPI entry
│   ├── ml/
│   │   ├── training/           # Training scripts
│   │   ├── evaluation/         # Model evaluation
│   │   └── data/               # Data processing pipelines
│   ├── requirements.txt
│   └── Dockerfile
│
├── search-service/
├── analytics-service/
├── learning-service/
├── group-service/
├── media-service/
├── payment-service/
└── admin-service/
```

### 3.4 Databases Detail

#### PostgreSQL (Primary Relational Store)

Used for: Users, profiles, jobs, applications, connections, groups, courses, payments.

Key design decisions:
- **UUID primary keys** for all tables (distributed-friendly).
- **Row-Level Security (RLS)** for multi-tenant data isolation.
- **Partitioning** on high-volume tables (e.g., `job_applications` by month).
- **Read replicas** for analytics and search indexing.

#### MongoDB (Document Store)

Used for: Posts, articles, comments, messages, activity logs, notifications.

Key design decisions:
- **Flexible schemas** for evolving content types.
- **Capped collections** for activity feeds (auto-expire old entries).
- **Sharding** by user_id for horizontal scaling.
- **Change streams** to trigger Kafka events on mutations.

#### Neo4j (Graph Database)

Used for: Social graph (connections), degrees of separation, mutual connections, recommendation traversals.

Key design decisions:
- Nodes: `User`, `Company`, `Skill`, `Group`.
- Relationships: `CONNECTED_TO`, `WORKS_AT`, `HAS_SKILL`, `MEMBER_OF`, `ENDORSED`.
- Cypher queries for path-finding (mutual connections, connection suggestions).

#### Redis (Cache + Sessions)

Used for: Session storage, feed caching, rate limiting, real-time presence, pub/sub for WebSocket scaling.

Key design decisions:
- **Redis Cluster** for high availability.
- **Sorted sets** for feed ranking.
- **Pub/Sub** for typing indicators and presence across WebSocket instances.
- **TTL-based** cache invalidation for profile views, search results.

#### ElasticSearch (Search + Recommendations)

Used for: Full-text search (profiles, jobs, posts, groups), autocomplete, faceted filtering, job matching scoring.

Key design decisions:
- **Custom analyzers** for name matching (phonetic, synonym).
- **Weighted scoring** for search relevance (profile completeness, engagement, recency).
- **Index per entity type** with periodic re-indexing from source databases.

#### ClickHouse (Analytics OLAP)

Used for: High-volume analytics — post impressions, profile views, engagement metrics, recruiter analytics.

Key design decisions:
- **Columnar storage** for fast aggregation queries.
- **Materialized views** for pre-computed dashboards.
- **Kafka integration** for real-time event ingestion.

---

## 4. Database Schema Design

### 4.1 Core Tables (PostgreSQL)

```sql
-- Users & Profiles
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(255) UNIQUE NOT NULL,
    password_hash   VARCHAR(255),
    phone           VARCHAR(20),
    mfa_enabled     BOOLEAN DEFAULT false,
    mfa_secret      VARCHAR(255),
    email_verified  BOOLEAN DEFAULT false,
    status          VARCHAR(20) DEFAULT 'active',  -- active, suspended, deactivated
    role            VARCHAR(20) DEFAULT 'user',     -- user, recruiter, admin
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE profiles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    headline        VARCHAR(300),
    summary         TEXT,
    location        VARCHAR(200),
    website         VARCHAR(500),
    photo_url       VARCHAR(500),
    banner_url      VARCHAR(500),
    is_open_to_work BOOLEAN DEFAULT false,
    is_hiring       BOOLEAN DEFAULT false,
    profile_score   INTEGER DEFAULT 0,      -- Completeness score (0-100)
    visibility      VARCHAR(20) DEFAULT 'public',
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE experiences (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id      UUID REFERENCES profiles(id) ON DELETE CASCADE,
    company_id      UUID REFERENCES companies(id),
    title           VARCHAR(200) NOT NULL,
    employment_type VARCHAR(50),   -- full-time, part-time, contract, freelance
    location        VARCHAR(200),
    location_type   VARCHAR(20),   -- onsite, remote, hybrid
    start_date      DATE NOT NULL,
    end_date        DATE,          -- NULL = current
    description     TEXT,
    media           JSONB,         -- [{url, type, title}]
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE education (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id      UUID REFERENCES profiles(id) ON DELETE CASCADE,
    school          VARCHAR(300) NOT NULL,
    degree          VARCHAR(200),
    field_of_study  VARCHAR(200),
    start_date      DATE,
    end_date        DATE,
    grade           VARCHAR(50),
    activities      TEXT,
    description     TEXT,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE skills (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(100) UNIQUE NOT NULL,
    category        VARCHAR(100),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE profile_skills (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id      UUID REFERENCES profiles(id) ON DELETE CASCADE,
    skill_id        UUID REFERENCES skills(id),
    proficiency     VARCHAR(20) DEFAULT 'intermediate',
    endorsement_count INTEGER DEFAULT 0,
    UNIQUE(profile_id, skill_id)
);

CREATE TABLE endorsements (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_skill_id UUID REFERENCES profile_skills(id) ON DELETE CASCADE,
    endorsed_by     UUID REFERENCES users(id),
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(profile_skill_id, endorsed_by)
);

CREATE TABLE recommendations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id       UUID REFERENCES users(id),
    recipient_id    UUID REFERENCES users(id),
    relationship    VARCHAR(100),    -- "managed directly", "worked together", etc.
    text            TEXT NOT NULL,
    status          VARCHAR(20) DEFAULT 'pending',  -- pending, visible, hidden
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Connections
CREATE TABLE connections (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requester_id    UUID REFERENCES users(id),
    recipient_id    UUID REFERENCES users(id),
    status          VARCHAR(20) DEFAULT 'pending',  -- pending, accepted, declined
    note            VARCHAR(300),
    connected_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(requester_id, recipient_id)
);

-- Companies
CREATE TABLE companies (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(300) NOT NULL,
    slug            VARCHAR(300) UNIQUE,
    logo_url        VARCHAR(500),
    banner_url      VARCHAR(500),
    description     TEXT,
    industry        VARCHAR(200),
    company_size    VARCHAR(50),
    website         VARCHAR(500),
    headquarters    VARCHAR(200),
    founded_year    INTEGER,
    specialties     TEXT[],
    admin_user_id   UUID REFERENCES users(id),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Jobs
CREATE TABLE jobs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id      UUID REFERENCES companies(id),
    posted_by       UUID REFERENCES users(id),
    title           VARCHAR(300) NOT NULL,
    description     TEXT NOT NULL,
    employment_type VARCHAR(50),
    seniority_level VARCHAR(50),
    location        VARCHAR(200),
    location_type   VARCHAR(20),
    salary_min      DECIMAL(12,2),
    salary_max      DECIMAL(12,2),
    salary_currency VARCHAR(3) DEFAULT 'USD',
    required_skills UUID[],
    benefits        TEXT[],
    status          VARCHAR(20) DEFAULT 'active',
    easy_apply      BOOLEAN DEFAULT true,
    applicant_count INTEGER DEFAULT 0,
    expires_at      TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE job_applications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id          UUID REFERENCES jobs(id) ON DELETE CASCADE,
    applicant_id    UUID REFERENCES users(id),
    resume_url      VARCHAR(500),
    cover_letter    TEXT,
    answers         JSONB,          -- Custom question answers
    status          VARCHAR(30) DEFAULT 'applied',
    -- applied, viewed, shortlisted, interviewing, offered, rejected, withdrawn
    recruiter_notes TEXT,
    applied_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(job_id, applicant_id)
) PARTITION BY RANGE (applied_at);

-- Groups
CREATE TABLE groups (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(300) NOT NULL,
    slug            VARCHAR(300) UNIQUE,
    description     TEXT,
    cover_url       VARCHAR(500),
    privacy         VARCHAR(20) DEFAULT 'public',   -- public, private, invite-only
    industry        VARCHAR(200),
    rules           TEXT,
    member_count    INTEGER DEFAULT 0,
    admin_id        UUID REFERENCES users(id),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE group_members (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id        UUID REFERENCES groups(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id),
    role            VARCHAR(20) DEFAULT 'member',   -- admin, moderator, member
    joined_at       TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(group_id, user_id)
);
```

### 4.2 Content Collections (MongoDB)

```javascript
// posts collection
{
  _id: ObjectId,
  authorId: UUID,             // Reference to PostgreSQL user
  type: "text" | "image" | "video" | "article" | "poll" | "document",
  content: {
    text: String,
    media: [{ url: String, type: String, alt: String }],
    poll: {
      question: String,
      options: [{ id: String, text: String, votes: Number }],
      expiresAt: Date,
      multiSelect: Boolean
    }
  },
  hashtags: [String],
  mentions: [UUID],
  visibility: "public" | "connections" | "group",
  groupId: UUID | null,
  metrics: {
    likes: Number,
    comments: Number,
    shares: Number,
    views: Number,
    impressions: Number
  },
  reactions: {
    insightful: Number,
    love: Number,
    celebrate: Number,
    curious: Number,
    idea: Number
  },
  isEdited: Boolean,
  scheduledFor: Date | null,
  createdAt: Date,
  updatedAt: Date
}

// comments collection
{
  _id: ObjectId,
  postId: ObjectId,
  authorId: UUID,
  parentCommentId: ObjectId | null,   // For threaded replies
  content: String,
  media: [{ url: String, type: String }],
  mentions: [UUID],
  reactions: { ... },
  isEdited: Boolean,
  createdAt: Date
}

// messages collection
{
  _id: ObjectId,
  conversationId: ObjectId,
  senderId: UUID,
  type: "text" | "image" | "file" | "voice" | "system",
  content: {
    text: String,             // Encrypted at rest
    media: { url: String, type: String, name: String, size: Number },
  },
  readBy: [{ userId: UUID, readAt: Date }],
  replyTo: ObjectId | null,
  isDeleted: Boolean,
  createdAt: Date
}

// conversations collection
{
  _id: ObjectId,
  type: "direct" | "group",
  participants: [UUID],
  groupName: String | null,
  groupAvatar: String | null,
  adminIds: [UUID],
  lastMessage: {
    content: String,
    senderId: UUID,
    sentAt: Date
  },
  createdAt: Date,
  updatedAt: Date
}

// notifications collection
{
  _id: ObjectId,
  recipientId: UUID,
  type: "connection_request" | "connection_accepted" | "post_like" |
        "comment" | "mention" | "job_alert" | "endorsement" |
        "message" | "group_invite" | "profile_view" | "system",
  actorId: UUID,
  entityType: "post" | "job" | "profile" | "group" | "message",
  entityId: String,
  title: String,
  body: String,
  imageUrl: String,
  actionUrl: String,
  isRead: Boolean,
  channels: ["in_app", "email", "push", "sms"],
  createdAt: Date
}
```

### 4.3 Graph Model (Neo4j)

```cypher
// Node types
(:User {id, name, headline, industry})
(:Company {id, name, industry})
(:Skill {id, name, category})
(:Group {id, name})

// Relationships
(:User)-[:CONNECTED_TO {since}]->(:User)
(:User)-[:FOLLOWS]->(:User)
(:User)-[:WORKS_AT {title, since, until}]->(:Company)
(:User)-[:HAS_SKILL {proficiency, endorsements}]->(:Skill)
(:User)-[:MEMBER_OF {role, since}]->(:Group)
(:User)-[:ENDORSED {skill_id}]->(:User)
(:User)-[:STUDIED_AT {degree, field}]->(:Company)  // Schools as companies
(:Company)-[:IN_INDUSTRY]->(:Industry)

// Query: Mutual connections
MATCH (me:User {id: $userId})-[:CONNECTED_TO]-(mutual)-[:CONNECTED_TO]-(target:User {id: $targetId})
RETURN mutual

// Query: Connection suggestions (2nd degree with shared skills)
MATCH (me:User {id: $userId})-[:CONNECTED_TO]-()-[:CONNECTED_TO]-(suggestion)
WHERE NOT (me)-[:CONNECTED_TO]-(suggestion) AND me <> suggestion
WITH suggestion, count(*) AS mutualCount
MATCH (me)-[:HAS_SKILL]->(s:Skill)<-[:HAS_SKILL]-(suggestion)
RETURN suggestion, mutualCount, count(s) AS sharedSkills
ORDER BY mutualCount DESC, sharedSkills DESC
LIMIT 20
```

---

## 5. API Design

### 5.1 REST API Endpoints

```
Authentication:
  POST   /api/v1/auth/signup              # Register new user
  POST   /api/v1/auth/login               # Email/password login
  POST   /api/v1/auth/oauth/:provider     # OAuth callback (google, github, microsoft)
  POST   /api/v1/auth/refresh             # Refresh access token
  POST   /api/v1/auth/logout              # Invalidate session
  POST   /api/v1/auth/mfa/enable          # Enable MFA
  POST   /api/v1/auth/mfa/verify          # Verify MFA code
  POST   /api/v1/auth/forgot-password     # Send reset email
  POST   /api/v1/auth/reset-password      # Reset with token

Profiles:
  GET    /api/v1/profiles/:id             # Get profile (public view)
  GET    /api/v1/profiles/me              # Get own profile
  PATCH  /api/v1/profiles/me              # Update profile
  POST   /api/v1/profiles/me/photo        # Upload profile photo
  GET    /api/v1/profiles/:id/experience  # Get work experience
  POST   /api/v1/profiles/me/experience   # Add experience
  PATCH  /api/v1/profiles/me/experience/:id
  DELETE /api/v1/profiles/me/experience/:id
  GET    /api/v1/profiles/:id/education
  POST   /api/v1/profiles/me/education
  GET    /api/v1/profiles/:id/skills
  POST   /api/v1/profiles/me/skills
  POST   /api/v1/profiles/:id/skills/:skillId/endorse
  POST   /api/v1/profiles/:id/recommend   # Write recommendation
  GET    /api/v1/profiles/:id/portfolio
  POST   /api/v1/profiles/me/portfolio    # Upload portfolio item

Connections:
  GET    /api/v1/connections              # My connections (paginated)
  POST   /api/v1/connections/request      # Send connection request
  PATCH  /api/v1/connections/:id/accept
  PATCH  /api/v1/connections/:id/decline
  DELETE /api/v1/connections/:id          # Remove connection
  GET    /api/v1/connections/pending      # Pending requests
  GET    /api/v1/connections/suggestions  # AI-powered suggestions
  GET    /api/v1/connections/mutual/:userId

Content:
  GET    /api/v1/feed                     # Personalized feed (paginated)
  POST   /api/v1/posts                    # Create post
  GET    /api/v1/posts/:id
  PATCH  /api/v1/posts/:id
  DELETE /api/v1/posts/:id
  POST   /api/v1/posts/:id/react          # Like/react
  DELETE /api/v1/posts/:id/react
  GET    /api/v1/posts/:id/comments
  POST   /api/v1/posts/:id/comments       # Add comment
  POST   /api/v1/posts/:id/share
  POST   /api/v1/articles                 # Create article
  GET    /api/v1/trending                 # Trending topics/hashtags

Jobs:
  GET    /api/v1/jobs                     # Search jobs (filters, pagination)
  GET    /api/v1/jobs/:id
  POST   /api/v1/jobs                     # Create job posting (recruiter)
  PATCH  /api/v1/jobs/:id
  DELETE /api/v1/jobs/:id
  POST   /api/v1/jobs/:id/apply           # Apply to job
  GET    /api/v1/jobs/:id/applicants      # Recruiter: view applicants
  PATCH  /api/v1/applications/:id/status  # Recruiter: update status
  GET    /api/v1/applications/me          # My applications
  GET    /api/v1/jobs/recommended         # AI job recommendations
  GET    /api/v1/salary-insights          # Salary data

Messaging:
  GET    /api/v1/conversations            # My conversations
  POST   /api/v1/conversations            # Start new conversation
  GET    /api/v1/conversations/:id/messages
  POST   /api/v1/conversations/:id/messages  # Send message
  PATCH  /api/v1/conversations/:id/read      # Mark as read
  DELETE /api/v1/messages/:id                # Delete message

Groups:
  GET    /api/v1/groups                   # Browse/search groups
  POST   /api/v1/groups                   # Create group
  GET    /api/v1/groups/:id
  POST   /api/v1/groups/:id/join
  POST   /api/v1/groups/:id/leave
  GET    /api/v1/groups/:id/posts         # Group feed
  POST   /api/v1/groups/:id/posts         # Post in group
  GET    /api/v1/groups/:id/members
  POST   /api/v1/groups/:id/events        # Create event

Learning:
  GET    /api/v1/courses                  # Browse courses
  GET    /api/v1/courses/:id
  POST   /api/v1/courses/:id/enroll
  GET    /api/v1/learning/my-courses      # Enrolled courses
  PATCH  /api/v1/learning/progress/:courseId
  GET    /api/v1/learning/skill-gap       # AI skill gap analysis
  GET    /api/v1/learning/path            # Personalized learning path
  GET    /api/v1/certifications/me        # My certificates

Search:
  GET    /api/v1/search?q=&type=          # Universal search
  GET    /api/v1/search/people
  GET    /api/v1/search/jobs
  GET    /api/v1/search/companies
  GET    /api/v1/search/posts
  GET    /api/v1/search/groups

Analytics:
  GET    /api/v1/analytics/profile-views
  GET    /api/v1/analytics/post-stats/:postId
  GET    /api/v1/analytics/search-appearances
  GET    /api/v1/analytics/dashboard       # Recruiter/company dashboard
```

### 5.2 GraphQL Schema (Key Types)

```graphql
type User {
  id: ID!
  email: String!
  profile: Profile!
  connections(first: Int, after: String): ConnectionConnection!
  posts(first: Int, after: String): PostConnection!
  groups: [Group!]!
  applications: [JobApplication!]!
}

type Profile {
  id: ID!
  firstName: String!
  lastName: String!
  headline: String
  summary: String
  location: String
  photoUrl: String
  isOpenToWork: Boolean!
  profileScore: Int!
  experiences: [Experience!]!
  education: [Education!]!
  skills: [ProfileSkill!]!
  recommendations: [Recommendation!]!
  portfolio: [PortfolioItem!]!
}

type Post {
  id: ID!
  author: User!
  content: PostContent!
  hashtags: [String!]!
  mentions: [User!]!
  metrics: PostMetrics!
  comments(first: Int, after: String): CommentConnection!
  myReaction: ReactionType
  createdAt: DateTime!
}

type Job {
  id: ID!
  company: Company!
  title: String!
  description: String!
  employmentType: EmploymentType!
  location: String
  salaryRange: SalaryRange
  requiredSkills: [Skill!]!
  matchScore: Float        # AI-computed for current user
  applicantCount: Int!
  createdAt: DateTime!
}

type Query {
  me: User!
  user(id: ID!): User
  feed(first: Int, after: String): PostConnection!
  searchJobs(filters: JobSearchInput!, first: Int, after: String): JobConnection!
  searchPeople(query: String!, filters: PeopleSearchInput): UserConnection!
  connectionSuggestions(first: Int): [ConnectionSuggestion!]!
  jobRecommendations(first: Int): [Job!]!
  trendingTopics: [TrendingTopic!]!
  skillGapAnalysis(targetRole: String!): SkillGapReport!
}

type Mutation {
  updateProfile(input: UpdateProfileInput!): Profile!
  createPost(input: CreatePostInput!): Post!
  reactToPost(postId: ID!, reaction: ReactionType!): Post!
  sendConnectionRequest(userId: ID!, note: String): Connection!
  applyToJob(jobId: ID!, input: JobApplicationInput!): JobApplication!
  sendMessage(conversationId: ID!, content: MessageInput!): Message!
}

type Subscription {
  newMessage(conversationId: ID!): Message!
  newNotification: Notification!
  feedUpdate: Post!
}
```

### 5.3 WebSocket Events

```
Client → Server:
  message:send          { conversationId, content, type }
  message:typing        { conversationId, isTyping }
  message:read          { conversationId, messageId }
  presence:update       { status: "online" | "away" | "offline" }

Server → Client:
  message:new           { message }
  message:typing        { conversationId, userId, isTyping }
  message:read          { conversationId, userId, messageId }
  notification:new      { notification }
  feed:update           { post }
  connection:request    { connection }
  presence:change       { userId, status }
```

---

## 6. AI/ML Pipeline

### 6.1 Models & Use Cases

| Model | Purpose | Algorithm / Approach | Training Data |
|---|---|---|---|
| **Connection Recommender** | Suggest people to connect with | Graph Neural Network (GNN) + collaborative filtering | Connection graph, profile similarity, interaction history |
| **Job Matcher** | Match candidates to jobs | BERT-based semantic matching + gradient boosted ranking | Job descriptions, resumes, application outcomes |
| **Feed Ranker** | Personalize home feed | Multi-objective ranking (engagement + relevance + freshness) | User interactions, dwell time, content features |
| **Skill Gap Analyzer** | Identify missing skills for target roles | NLP extraction + statistical comparison | Job postings, profile skills, industry benchmarks |
| **Content Moderator** | Flag harmful/spam content | Fine-tuned LLM classifier + rule engine | Labeled content dataset, community reports |
| **Career Path Predictor** | Suggest next career moves | Sequence model on career trajectories | Anonymized career history data |
| **Smart Compose** | Autocomplete messages/posts | Fine-tuned GPT-style model | Platform text corpus |
| **Salary Predictor** | Estimate fair salary ranges | XGBoost regression | Crowd-sourced salary data, job features |

### 6.2 ML Infrastructure

```
┌─────────────────────────────────────────────────────────┐
│                    ML Pipeline                           │
│                                                         │
│  ┌──────────┐   ┌──────────┐   ┌──────────────────┐   │
│  │ Data      │──▶│ Feature   │──▶│ Model Training   │   │
│  │ Ingestion │   │ Store     │   │ (PyTorch /       │   │
│  │ (Kafka)   │   │ (Feast)   │   │  HuggingFace)    │   │
│  └──────────┘   └──────────┘   └────────┬─────────┘   │
│                                          │              │
│                                          ▼              │
│                                 ┌──────────────────┐   │
│                                 │ Model Registry   │   │
│                                 │ (MLflow)         │   │
│                                 └────────┬─────────┘   │
│                                          │              │
│                                          ▼              │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Serving Layer                                     │  │
│  │  ├── Real-time: FastAPI + TorchServe             │  │
│  │  ├── Batch: Apache Spark jobs                    │  │
│  │  └── A/B Testing: feature flags + metrics        │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  Monitoring: model drift detection, performance alerts  │
└─────────────────────────────────────────────────────────┘
```

### 6.3 Python AI Service Structure

```python
# FastAPI application structure
app/
├── main.py
├── config.py
├── routers/
│   ├── recommendations.py    # /recommend/connections, /recommend/jobs
│   ├── feed_ranking.py       # /rank/feed
│   ├── skill_analysis.py     # /analyze/skill-gap
│   ├── content_moderation.py # /moderate/content
│   └── search_ranking.py     # /rank/search-results
├── services/
│   ├── embedding_service.py  # Text/profile embeddings
│   ├── matching_service.py   # Job-candidate matching
│   ├── ranking_service.py    # Feed/search ranking
│   └── nlp_service.py        # NLP utilities
├── models/
│   ├── connection_recommender.py
│   ├── job_matcher.py
│   ├── feed_ranker.py
│   └── skill_extractor.py
├── utils/
│   ├── feature_engineering.py
│   ├── preprocessing.py
│   └── evaluation.py
└── proto/
    └── ai_service.proto      # gRPC definitions
```

---

## 7. Differentiators from LinkedIn

### 7.1 Personalized AI-Driven Career Guidance

```
Features LinkedIn Lacks:
├── Interactive career path explorer (visual graph of possible career moves)
├── AI career coach chatbot (advice on skills, resume, interview prep)
├── "What-if" scenario modeling ("If I learn X, my match score for Y improves by Z%")
├── Industry trend alerts (emerging skills, declining roles)
└── Personalized weekly career digest (AI-curated insights + action items)
```

### 7.2 Integrated Portfolio Showcase

```
Beyond a Simple "Featured" Section:
├── GitHub integration: auto-import pinned repos with language stats
├── Design portfolio: embed Figma/Dribbble/Behance projects
├── Code playground: live runnable code snippets on profile
├── Media gallery: videos, presentations, publications
├── Case studies: structured project write-ups with metrics
└── Portfolio analytics: who viewed what, most popular items
```

### 7.3 Gamification System

```
Engagement Mechanics:
├── Badges:
│   ├── Profile Maestro (100% complete profile)
│   ├── Thought Leader (100+ post engagement avg)
│   ├── Helper (50+ answers marked helpful in forums)
│   ├── Connector (500+ connections)
│   ├── Lifelong Learner (10+ courses completed)
│   └── Industry Expert (top 5% engagement in a skill category)
│
├── Milestones:
│   ├── Career anniversaries → auto-generated celebration posts
│   ├── Network growth milestones (100, 500, 1000+)
│   ├── Content milestones (first post, first viral post, 100 articles)
│   └── Learning milestones (first cert, learning streak)
│
├── Streaks:
│   ├── Daily login streak → bonus visibility in search
│   ├── Learning streak → streak counter on profile
│   ├── Posting streak → content creator badge
│   └── Helping streak → community champion badge
│
└── Leaderboards:
    ├── Top contributors per group/community
    ├── Top helpers in forums (weekly/monthly)
    ├── Most endorsed skill holders
    └── Course completion leaderboards
```

### 7.4 Stronger Community-Building Tools

```
Enhanced Community Features:
├── Forums with Q&A (Stack Overflow-style) within groups
├── Live polls with real-time results during events
├── Collaborative knowledge bases (group wikis)
├── Scheduled "office hours" sessions with leaders
├── Community challenges (hackathons, writing challenges)
├── Peer review system for portfolio items
└── Mentorship program with structured milestones
```

### 7.5 Enhanced Privacy Controls

```
Privacy Transparency Dashboard:
├── Data usage audit log (what data is collected and how it's used)
├── Granular visibility toggles per profile section
├── "Incognito browsing" mode (browse without appearing in profile views)
├── Data export (one-click full data download)
├── Third-party access log (which apps accessed your data)
├── Ad preference controls with full opt-out option
├── Connection visibility controls (hide connection list)
└── Activity visibility (who can see your likes, comments, shares)
```

---

## 8. Scalability Considerations

### 8.1 Infrastructure Scaling

```
Horizontal Scaling Strategy:
├── Kubernetes (K8s):
│   ├── Horizontal Pod Autoscaler (HPA) per microservice
│   ├── Custom metrics-based scaling (queue depth, request latency)
│   ├── Node auto-scaling based on cluster utilization
│   └── Pod disruption budgets for zero-downtime deployments
│
├── Database Scaling:
│   ├── PostgreSQL: Read replicas (primary-replica) + connection pooling (PgBouncer)
│   ├── MongoDB: Sharding by userId for write distribution
│   ├── Redis Cluster: 6-node cluster with automatic failover
│   ├── ElasticSearch: Multi-node cluster with index sharding
│   └── Neo4j: Causal cluster (core + read replicas)
│
├── CDN & Edge:
│   ├── Cloudflare for static assets, images (with image resizing at edge)
│   ├── Edge functions for geolocation-based routing
│   └── Regional cache for API responses (feeds, profiles)
│
└── Multi-Region Deployment:
    ├── Primary: US-East (AWS us-east-1) or GCP us-central1
    ├── Secondary: EU-West (GDPR compliance)
    ├── Tertiary: Asia-Pacific (latency optimization)
    └── Global load balancing with DNS-based routing
```

### 8.2 Event-Driven Architecture

```
Apache Kafka Event Bus:
├── Topics:
│   ├── user.events           (signup, profile-update, login)
│   ├── content.events        (post-created, post-liked, comment-added)
│   ├── connection.events     (request-sent, accepted, removed)
│   ├── job.events            (posted, applied, status-changed)
│   ├── messaging.events      (message-sent, message-read)
│   ├── notification.events   (generated notifications for all channels)
│   ├── analytics.events      (page-view, click, impression, dwell-time)
│   └── search.index.events   (entities to re-index in ElasticSearch)
│
├── Consumer Groups:
│   ├── notification-service → consumes all event types → generates notifications
│   ├── analytics-service → consumes analytics.events → writes to ClickHouse
│   ├── search-service → consumes search.index.events → updates ES indices
│   ├── feed-service → consumes content + connection events → rebuilds feed caches
│   └── ai-service → consumes interaction events → retrains recommendation models
│
├── Guarantees:
│   ├── At-least-once delivery (with idempotent consumers)
│   ├── Ordered per partition (user-based partitioning)
│   └── 7-day retention for replay capability
│
└── Estimated Throughput:
    ├── 100K+ events/second at scale
    ├── 3-node Kafka cluster (expandable)
    └── Schema Registry for event versioning (Avro)
```

### 8.3 Caching Strategy

```
Multi-Layer Caching:
├── L1 - Browser/Client:
│   ├── Service Worker cache for PWA (static assets, shell)
│   ├── TanStack Query cache (stale-while-revalidate)
│   └── LocalStorage for user preferences
│
├── L2 - CDN Edge:
│   ├── Public profiles (cache-control: 5 min)
│   ├── Company pages (cache-control: 10 min)
│   ├── Static content (cache-control: 1 year, immutable)
│   └── API responses with Vary headers
│
├── L3 - Application (Redis):
│   ├── User sessions (TTL: 24h)
│   ├── Feed cache per user (sorted set, TTL: 5 min)
│   ├── Profile view counts (HyperLogLog, flushed to DB hourly)
│   ├── Rate limiting counters (sliding window)
│   ├── Real-time presence map
│   └── Search result cache (TTL: 1 min)
│
└── L4 - Database:
    ├── PostgreSQL: pg_stat_statements + query plan cache
    ├── MongoDB: WiredTiger cache (RAM-based)
    └── ElasticSearch: request cache + field data cache
```

### 8.4 Performance Targets

| Metric | Target | Strategy |
|---|---|---|
| API response time (p95) | < 200ms | Redis caching, connection pooling, query optimization |
| Feed load time | < 500ms | Pre-computed feed cache in Redis sorted sets |
| Search results | < 300ms | ElasticSearch with optimized indices |
| Message delivery | < 100ms | WebSocket + Redis pub/sub |
| Time to first byte (TTFB) | < 100ms | CDN, SSR, edge computing |
| Uptime SLA | 99.95% | Multi-AZ, health checks, auto-failover |
| Concurrent WebSocket connections | 1M+ | Horizontal scaling with sticky sessions |

---

## 9. Security & Compliance

### 9.1 Authentication & Authorization

```
Security Layers:
├── Authentication:
│   ├── OAuth 2.0 + OpenID Connect (Google, GitHub, Microsoft, Apple)
│   ├── SAML 2.0 for enterprise SSO
│   ├── JWT access tokens (15 min expiry) + refresh tokens (7 day, rotated)
│   ├── MFA: TOTP (Google Authenticator), SMS fallback, WebAuthn/FIDO2
│   ├── Passwordless login (magic link email)
│   └── Device fingerprinting + suspicious login alerts
│
├── Authorization:
│   ├── RBAC: user, recruiter, company_admin, moderator, system_admin
│   ├── ABAC: attribute-based policies (profile visibility, content access)
│   ├── Resource-level permissions (own posts, group admin actions)
│   └── API scopes for third-party integrations
│
└── Session Security:
    ├── HttpOnly, Secure, SameSite=Strict cookies
    ├── CSRF protection (double-submit cookie pattern)
    ├── Session invalidation on password change
    └── Active session management (view + revoke devices)
```

### 9.2 Data Protection

```
Encryption:
├── In Transit: TLS 1.3 everywhere (API, WebSocket, inter-service gRPC)
├── At Rest: AES-256 encryption for databases and file storage
├── Messages: End-to-end encryption (Signal Protocol) for DMs
├── Sensitive Fields: Column-level encryption (SSN, phone, email) with KMS
└── Key Management: AWS KMS / GCP Cloud KMS with automatic rotation

Data Handling:
├── PII masking in logs (automated)
├── Data anonymization for analytics pipeline
├── Automated PII scanning in code reviews
└── Secure deletion (crypto-shredding for GDPR "right to be forgotten")
```

### 9.3 Compliance

```
GDPR:
├── Consent management (granular opt-in/opt-out)
├── Right to access (data export in machine-readable format)
├── Right to erasure (account deletion with 30-day grace period)
├── Data portability (JSON/CSV export of all user data)
├── Data Processing Agreements (DPA) with all sub-processors
├── Privacy Impact Assessments (PIA) for new features
└── Data Protection Officer (DPO) designation

Additional:
├── CCPA compliance (California Consumer Privacy Act)
├── SOC 2 Type II certification
├── OWASP Top 10 mitigation
├── Regular penetration testing (quarterly)
├── Bug bounty program
├── Vulnerability scanning (Snyk, Dependabot, SAST/DAST)
└── Incident response plan with 72-hour notification SLA
```

---

## 10. DevOps & Infrastructure

### 10.1 CI/CD Pipeline

```yaml
# GitHub Actions - Simplified Pipeline
Pipeline Stages:
├── 1. Code Quality:
│   ├── Lint (ESLint, Prettier)
│   ├── Type check (TypeScript)
│   ├── Unit tests (Vitest / Jest, >80% coverage)
│   └── Security scan (Snyk, CodeQL)
│
├── 2. Build:
│   ├── Build all microservices (Docker multi-stage)
│   ├── Build frontend (Next.js static + SSR)
│   └── Push images to Container Registry (ECR/GCR)
│
├── 3. Integration Testing:
│   ├── Spin up docker-compose (all services)
│   ├── Run API integration tests (Supertest)
│   ├── Run E2E tests (Playwright)
│   └── Performance baseline (k6 smoke test)
│
├── 4. Deploy Staging:
│   ├── Kubernetes apply to staging namespace
│   ├── Database migrations (Prisma migrate)
│   ├── Smoke tests against staging
│   └── Manual approval gate
│
├── 5. Deploy Production:
│   ├── Blue-green or canary deployment
│   ├── Automated rollback on error rate spike
│   ├── Post-deploy health checks
│   └── Slack/Teams notification
│
└── 6. Post-Deploy:
    ├── Synthetic monitoring checks
    ├── Performance regression detection
    └── Feature flag activation (LaunchDarkly)
```

### 10.2 Infrastructure as Code

```
Terraform / Pulumi:
├── Kubernetes cluster (EKS/GKE/AKS)
├── RDS PostgreSQL (Multi-AZ)
├── MongoDB Atlas cluster
├── ElastiCache (Redis Cluster)
├── ElasticSearch (OpenSearch Service)
├── S3 buckets (media, backups)
├── CloudFront / Cloud CDN
├── Route 53 / Cloud DNS
├── VPC, subnets, security groups
├── IAM roles and policies
├── Secrets Manager
└── Monitoring stack (CloudWatch, Datadog)
```

### 10.3 Monitoring & Observability

```
Three Pillars:
├── Metrics (Prometheus + Grafana):
│   ├── Request rate, error rate, latency (RED metrics) per service
│   ├── Database connection pool utilization
│   ├── Kafka consumer lag
│   ├── Cache hit/miss ratios
│   ├── WebSocket active connections
│   └── Custom business metrics (signups/day, posts/hour, DAU/MAU)
│
├── Logging (ELK Stack):
│   ├── Structured JSON logs from all services
│   ├── Centralized in ElasticSearch via Logstash/Fluentd
│   ├── Kibana dashboards for log analysis
│   ├── Log-based alerting for errors and anomalies
│   └── 30-day retention with archival to S3
│
├── Tracing (Jaeger / OpenTelemetry):
│   ├── Distributed request tracing across microservices
│   ├── Latency breakdown per service hop
│   ├── Error propagation tracking
│   └── Performance bottleneck identification
│
└── Alerting:
    ├── PagerDuty/Opsgenie integration
    ├── Severity-based routing (P1 → immediate, P3 → next business day)
    ├── Runbooks linked to each alert
    └── SLO-based burn rate alerts
```

---

## 11. Project Structure (Monorepo)

```
proconnect/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # Lint, test, build
│   │   ├── deploy-staging.yml
│   │   ├── deploy-prod.yml
│   │   └── security-scan.yml
│   └── CODEOWNERS
│
├── apps/
│   ├── web/                    # Next.js web app
│   ├── mobile/                 # React Native app
│   └── admin/                  # Admin dashboard
│
├── services/
│   ├── user-service/           # NestJS
│   ├── content-service/        # NestJS
│   ├── job-service/            # NestJS
│   ├── messaging-service/      # NestJS
│   ├── notification-service/   # NestJS
│   ├── search-service/         # NestJS
│   ├── analytics-service/      # NestJS
│   ├── learning-service/       # NestJS
│   ├── group-service/          # NestJS
│   ├── media-service/          # NestJS
│   ├── payment-service/        # NestJS
│   ├── admin-service/          # NestJS
│   └── ai-service/             # Python FastAPI
│
├── packages/
│   ├── shared-types/           # TypeScript type definitions
│   ├── shared-utils/           # Common utilities
│   ├── ui-kit/                 # Shared React components
│   ├── api-client/             # Generated API client (OpenAPI)
│   ├── proto/                  # Protobuf definitions (gRPC)
│   └── eslint-config/          # Shared ESLint configuration
│
├── infrastructure/
│   ├── terraform/              # IaC for cloud resources
│   ├── kubernetes/
│   │   ├── base/               # Base K8s manifests
│   │   ├── overlays/
│   │   │   ├── staging/
│   │   │   └── production/
│   │   └── helm-charts/
│   ├── docker/
│   │   ├── docker-compose.yml  # Local development
│   │   └── docker-compose.test.yml
│   └── scripts/                # Deployment & utility scripts
│
├── docs/
│   ├── architecture/           # ADRs (Architecture Decision Records)
│   ├── api/                    # API documentation
│   ├── runbooks/               # Operational runbooks
│   └── onboarding/             # Developer onboarding
│
├── .env.example
├── turbo.json                  # Turborepo config
├── package.json                # Root workspace
├── pnpm-workspace.yaml
└── README.md
```

---

## 12. Milestones & Roadmap

### Phase 1: Foundation (Months 1–3)

```
MVP Core:
├── ✅ User auth (email + Google OAuth + MFA)
├── ✅ Profile CRUD (basic info, experience, education, skills)
├── ✅ Connection system (request, accept, decline)
├── ✅ Basic content feed (text posts + images)
├── ✅ Direct messaging (1:1, text only)
├── ✅ Basic search (people, posts)
├── ✅ Responsive web app (Next.js + TailwindCSS)
├── ✅ PostgreSQL + MongoDB + Redis setup
├── ✅ Docker + Docker Compose for local dev
└── ✅ CI/CD pipeline (GitHub Actions)
```

### Phase 2: Engagement (Months 4–6)

```
Social Features:
├── Articles (rich text editor)
├── Comments (threaded) + reactions
├── Hashtags + mentions + trending
├── Group messaging
├── Notifications (in-app + email)
├── Company pages (basic)
├── Groups (create, join, post)
├── Profile endorsements + recommendations
├── ElasticSearch integration (advanced search)
└── PWA support
```

### Phase 3: Monetization (Months 7–9)

```
Jobs & Premium:
├── Job portal (postings, search, filters)
├── Easy Apply
├── Application tracking (candidate + recruiter)
├── Recruiter dashboard
├── Salary insights
├── Premium subscription tiers (Stripe integration)
├── Company page analytics
├── Boosted posts (paid promotion)
├── AI job matching (v1)
└── Mobile app (React Native — iOS + Android)
```

### Phase 4: Intelligence (Months 10–12)

```
AI & Advanced Features:
├── AI connection suggestions
├── Personalized feed ranking
├── Skill gap analysis
├── Learning hub (courses, certifications)
├── Portfolio showcase (GitHub, Figma integration)
├── Gamification system (badges, streaks, milestones)
├── AI career coach chatbot
├── Content moderation (AI + human)
├── Forums (Q&A within groups)
└── Events (RSVP, calendar sync)
```

### Phase 5: Scale (Months 13–18)

```
Enterprise & Global:
├── Enterprise SSO (SAML)
├── Multi-region deployment
├── Advanced analytics dashboards
├── Kafka event-driven architecture
├── Neo4j graph database for network
├── End-to-end encrypted messaging
├── Privacy transparency dashboard
├── API marketplace (third-party integrations)
├── Mentorship program
├── Performance optimization (sub-200ms API p95)
└── SOC 2 compliance
```

---

## Appendix A: Technology Decision Matrix

| Category | Choice | Rationale |
|---|---|---|
| Frontend Framework | Next.js | SSR for SEO, RSC for performance, large ecosystem |
| CSS | TailwindCSS + shadcn/ui | Rapid development, consistent design, accessible components |
| Backend Framework | NestJS | Modular architecture, TypeScript-native, built-in DI, great for microservices |
| Primary DB | PostgreSQL | ACID compliance, JSON support, mature ecosystem, excellent for relational data |
| Document DB | MongoDB | Flexible schemas for content, good horizontal scaling |
| Graph DB | Neo4j | Purpose-built for social graph queries, Cypher query language |
| Cache | Redis | Versatile (cache, sessions, pub/sub, queues), battle-tested |
| Search | ElasticSearch | Industry standard for full-text search, faceting, and relevance scoring |
| Message Queue | Apache Kafka | High throughput, event sourcing, replay capability, ecosystem integrations |
| AI/ML | Python + FastAPI | ML ecosystem (PyTorch, HuggingFace), FastAPI performance |
| Container Orchestration | Kubernetes | Industry standard, auto-scaling, self-healing, multi-cloud |
| CI/CD | GitHub Actions | Native GitHub integration, generous free tier, marketplace actions |
| Monitoring | Prometheus + Grafana | Open source, Kubernetes-native, rich visualization |
| Monorepo Tool | Turborepo | Fast builds, smart caching, pnpm workspace support |

## Appendix B: Estimated Infrastructure Costs (at Scale — 1M users)

| Component | Service | Estimated Monthly Cost |
|---|---|---|
| Kubernetes Cluster | EKS/GKE (10 nodes) | $2,000–$4,000 |
| PostgreSQL | RDS Multi-AZ (db.r6g.xlarge) | $800–$1,200 |
| MongoDB | Atlas M30 cluster | $500–$1,000 |
| Redis | ElastiCache (r6g.large cluster) | $400–$600 |
| ElasticSearch | OpenSearch (3x m6g.large) | $600–$900 |
| Neo4j | Aura Professional | $500–$800 |
| Kafka | MSK (3 brokers) | $400–$700 |
| S3 / Storage | 5TB media + backups | $200–$400 |
| CDN | Cloudflare Pro/Business | $200–$500 |
| CI/CD | GitHub Actions (minutes) | $100–$300 |
| Monitoring | Datadog / self-hosted | $300–$800 |
| **Total** | | **$6,000–$11,200/month** |

---

*Blueprint Version: 1.0 | Last Updated: February 2026*
