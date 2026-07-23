# EcomStore - Enterprise Ecommerce Platform

A production-ready, full-stack ecommerce application built with Next.js 16, React 19, TypeScript, Prisma ORM, and PostgreSQL.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS v4, Shadcn UI
- **Database**: PostgreSQL + Prisma ORM v7
- **Auth**: NextAuth v5 (Credentials, Google, GitHub)
- **Payments**: Stripe
- **Storage**: Cloudinary
- **State**: Zustand + TanStack Query
- **Forms**: React Hook Form + Zod
- **Animation**: Framer Motion
- **Docker**: Multi-stage builds

## Features

### Authentication
- Email/password login & registration
- Google & GitHub OAuth
- Forgot/reset password flow
- JWT-based sessions
- Role-based access (Admin, Customer)

### Products
- Product listing with search, sort, filter
- Product detail with image gallery
- Product variants & specifications
- Product reviews & ratings
- Related products
- Infinite scroll / pagination

### Shopping
- Shopping cart (persistent)
- Wishlist
- Coupon/discount system
- Checkout with multiple payment methods
- Order confirmation

### Admin Dashboard
- Analytics overview
- Product CRUD (create, read, update, delete)
- Category & brand management
- Order management with status updates
- User management
- Review moderation
- Banner management
- Coupon management
- Inventory tracking

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 16+
- npm or yarn

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd ecom

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL, API keys, etc.

# Start database (using Docker)
docker-compose -f docker-compose.dev.yml up -d

# Push database schema
npm run db:push

# Seed the database
npm run db:seed

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Default Users

| Email | Password | Role |
|-------|----------|------|
| admin@ecommerce.com | admin123 | ADMIN |
| customer@ecommerce.com | password123 | CUSTOMER |

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Run Prettier
npm run typecheck    # Run TypeScript check
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
npm run db:reset     # Reset database
```

## Docker

```bash
# Development (database only)
docker-compose -f docker-compose.dev.yml up -d

# Production (full stack)
docker-compose up -d
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   ├── products/          # Product pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout flow
│   ├── orders/            # Order management
│   └── account/           # User account
├── components/
│   ├── ui/                # Reusable UI components (Shadcn)
│   ├── layout/            # Layout components
│   ├── auth/              # Auth components
│   ├── home/              # Homepage components
│   ├── products/          # Product components
│   ├── shopping/          # Shopping components
│   ├── orders/            # Order components
│   └── admin/             # Admin components
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities and configurations
├── stores/                # Zustand stores
└── types/                 # TypeScript types
prisma/
├── schema.prisma          # Database schema
├── seed.ts                # Database seed script
└── prisma.config.ts       # Prisma configuration
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | NextAuth secret key | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | No |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | No |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID | No |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret | No |
| `STRIPE_SECRET_KEY` | Stripe secret key | No |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | No |
| `SMTP_HOST` | Email SMTP host | No |

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Docker

```bash
docker-compose up -d
```

### Manual

```bash
npm run build
npm run start
```

## License

MIT
