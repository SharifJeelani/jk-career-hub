# JK Career Hub — Flow Diagram

## 1. User Journey Flow

```
                    +---------------------------+
                    |    User visits website     |
                    |   (http://localhost:3000)  |
                    +-------------+-------------+
                                  |
                    +-------------v-------------+
                    |      Homepage (/)          |
                    | - Stats Strip              |
                    | - Latest Jobs/Admissions   |
                    | - Closing Soon             |
                    | - Organizations            |
                    | - Results                  |
                    +---+------+------+---------+
                        |      |      |
           +------------+  +---+---+  +-------------+
           |               |       |                  |
     +-----v-----+  +-----v----+ +v-----------+ +----v------+
     | Jobs Page  |  | Results  | | Admissions | | Guidance  |
     | /jobs      |  | /results | | /admissions| | /guidance |
     +-----+------+  +----+----+ +-----+------+ +-----+-----+
           |               |            |              |
     +-----v------+  +----v----+ +-----v------+  +----v------+
     | Job Detail  |  | Result  | | Admission  |  | WhatsApp  |
     | /jobs/[slug]|  | Detail  | | Detail     |  | Connect   |
     +------+------+  +---------+ +------+-----+  +-----------+
            |                            |
      +-----v------+              +------v------+
      | Apply Link  |              | Apply Link   |
      | (external)  |              | (external)   |
      +-------------+              +--------------+
```

## 2. Authentication Flow

```
     +-------------------+
     | User clicks       |
     | "Sign In"         |
     +--------+----------+
              |
     +--------v----------+
     |   Login Page       |
     |   /login           |
     +---+----------+----+
         |          |
   +-----v----+ +--v----------+
   | Google    | | Phone OTP   |
   | OAuth     | | +91 XXXXXXX |
   +-----+----+ +------+------+
         |             |
   +-----v----+  +----v--------+
   | Google    |  | Enter OTP   |
   | Consent   |  | (6 digits)  |
   +-----+----+  +------+------+
         |              |
   +-----v--------------v------+
   | /api/auth/callback         |
   | - Exchange code for session|
   | - Create user row if new   |
   | - Set auth cookies         |
   +-------------+--------------+
                 |
   +-------------v--------------+
   |    Redirect to homepage     |
   |    or original page         |
   +-----------------------------+
```

## 3. Super Admin Setup Flow

```
     +----------------------------+
     | First time after deploy    |
     +-------------+--------------+
                   |
     +-------------v--------------+
     | 1. Sign in with Google     |
     |    (/login)                |
     +-------------+--------------+
                   |
     +-------------v--------------+
     | 2. Go to /admin-setup      |
     +-------------+--------------+
                   |
     +-------------v--------------+
     | 3. Click "Make Me Admin"   |
     |    (only works if no       |
     |     admin exists yet)      |
     +-------------+--------------+
                   |
     +-------------v--------------+
     | 4. Go to /admin            |
     |    Full admin panel access |
     +----------------------------+
```

## 4. Admin Panel Flow

```
     +----------------------------+
     |     Admin Dashboard        |
     |     /admin                 |
     +---+---+---+---+---+------+
         |   |   |   |   |
    +----v+  |  +v--+ | +v-----+
    |Posts |  |  |Orgs| | |Users|
    +--+--+  |  +----+ | +-----+
       |     |         |
    +--v--+  +---v--+  +----v-----+
    |Create|  |Blog |  |Contacts  |
    |Edit  |  |Pages|  |Analytics |
    |Delete|  +-----+  |Settings  |
    +------+            +----------+

    Admin can manage:
    - Posts (Jobs, Admissions, Exams, Results)
    - Organizations (JKSSB, JKPSC, KU, JU, etc.)
    - Users (roles: admin, editor, moderator, user)
    - Blog posts & CMS pages
    - Banners, FAQs, Testimonials
    - Menus (header, footer, mobile)
    - Notifications (push, email, WhatsApp, Telegram)
    - Categories & Important Dates
    - Services & Payments
    - Analytics & Revenue
    - Site Settings
```

## 5. Data Flow Architecture

```
    +----------+     +-----------+     +----------+
    |  Browser |<--->|  Next.js  |<--->| Supabase |
    |  (React) |     | (Server)  |     | Database |
    +----+-----+     +-----+-----+     +----+-----+
         |                  |                |
         |  SWR/fetch       | Server         | PostgreSQL
         |  client-side     | Components     | + RLS
         |                  |                |
    +----v-----+     +-----v-----+     +----v-----+
    | useAuth  |     | API Routes |     | Storage  |
    | usePosts |     | /api/*     |     | (Files)  |
    | useSWR   |     +-----+------+     +----------+
    +----------+           |
                     +-----v------+
                     | Admin Client|
                     | (service    |
                     |  role key)  |
                     +-------------+
```

## 6. Notification Flow

```
    +-------------------+
    | New Post Created  |
    | (by Admin)        |
    +--------+----------+
             |
    +--------v----------+
    | Webhook Trigger    |
    | /api/webhooks/     |
    | supabase           |
    +---+------+--------+
        |      |
   +----v-+ +--v---------+
   |In-App| |Telegram Bot |
   |Notif | |/api/notif/  |
   +------+ |telegram     |
             +---+---------+
                 |
        +--------v--------+
        | Telegram Channel |
        | @jkcareerhub     |
        +-----------------+

    Cron Jobs (automated):
    - /api/cron/close-expired    → Auto-close expired posts
    - /api/cron/deadline-reminders → 3-day deadline alerts
    - /api/cron/daily-digest     → Daily summary to Telegram
```

## 7. Payment Flow (Premium Services)

```
    +-------------------+
    | User selects plan |
    | (/services or     |
    |  /guidance)       |
    +--------+----------+
             |
    +--------v----------+
    | Create Razorpay   |
    | Order             |
    | /api/payments/    |
    | create-order      |
    +--------+----------+
             |
    +--------v----------+
    | Razorpay Checkout |
    | (popup)           |
    +--------+----------+
             |
    +--------v----------+
    | Verify Payment    |
    | /api/payments/    |
    | verify (HMAC)     |
    +--------+----------+
             |
    +--------v----------+
    | Update user plan  |
    | & subscription    |
    +-------------------+
```

## 8. Page Route Map

```
PUBLIC ROUTES:
  /                        → Homepage (stats, latest posts, orgs)
  /jobs                    → All government jobs
  /jobs/[slug]             → Job detail page
  /admissions              → All admissions
  /admissions/[slug]       → Admission detail
  /entrance-exams          → Entrance exams
  /entrance-exams/[slug]   → Exam detail
  /results                 → All results
  /results/[slug]          → Result detail
  /scholarships            → Scholarships
  /scholarships/[slug]     → Scholarship detail
  /organizations           → All organizations
  /organizations/[slug]    → Organization detail
  /syllabus                → Syllabus list
  /syllabus/[slug]         → Syllabus detail
  /previous-papers         → Previous papers
  /previous-papers/[slug]  → Paper detail
  /blog                    → Blog posts
  /blog/[slug]             → Blog post detail
  /search                  → Full-text search
  /contact                 → Contact form
  /services                → Coaching services
  /guidance                → Career guidance (HIGHLIGHTED)
  /calendar                → Important dates
  /admin-setup             → First-time admin setup
  /[slug]                  → Dynamic CMS pages

AUTH ROUTES:
  /login                   → Sign in (Google + Phone OTP)
  /register                → Redirects to /login
  /onboarding              → Profile completion

DASHBOARD ROUTES (authenticated):
  /dashboard               → User overview
  /dashboard/saved         → Saved/bookmarked posts
  /dashboard/applications  → Application tracking
  /dashboard/notifications → User notifications
  /dashboard/settings      → Profile settings

ADMIN ROUTES (admin/editor/moderator):
  /admin                   → Admin dashboard
  /admin/posts             → Manage all posts
  /admin/organizations     → Manage organizations
  /admin/users             → User management & roles
  /admin/blog              → Blog management
  /admin/pages             → CMS pages
  /admin/banners           → Banner management
  /admin/menus             → Menu builder
  /admin/faqs              → FAQ management
  /admin/testimonials      → Testimonials
  /admin/notifications     → Send notifications
  /admin/contacts          → Contact inquiries
  /admin/services          → Coaching services
  /admin/categories        → Category management
  /admin/important-dates   → Calendar dates
  /admin/analytics         → Charts & analytics
  /admin/previous-papers   → Papers management
  /admin/settings          → Site settings
```

## 9. Technology Stack

```
Frontend:  Next.js 14 (App Router) + React + TypeScript
Styling:   Tailwind CSS v3 (dark theme) + Custom CSS
Database:  Supabase (PostgreSQL + RLS)
Auth:      Supabase Auth (Google OAuth + Phone OTP)
Storage:   Supabase Storage (file uploads)
Payments:  Razorpay
Email:     Resend
Bot:       Telegram Bot API
Charts:    Recharts
Data:      SWR (client-side fetching)
Editor:    TipTap (rich text)
PWA:       Service Worker + Manifest
SEO:       Sitemap + Robots + JSON-LD + OG Tags
```

## 10. First-Time Setup Steps

1. Create Supabase project → Get URL + keys
2. Configure Google OAuth in Supabase
3. Run SQL migrations in Supabase SQL Editor
4. Run seed_data.sql for dummy data
5. Set up .env.local with all keys
6. `npm run dev` → Open http://localhost:3000
7. Sign in with Google
8. Go to /admin-setup → Click "Make Me Super Admin"
9. Go to /admin → Start managing content!
