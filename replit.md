# replit.md

## Overview

This is a full-stack TypeScript application featuring a commanding personal portfolio website for Alex Chen with sophisticated lone wolf aesthetics and natural leader presence. The application uses a modern tech stack with React frontend, Express backend, and PostgreSQL database with Drizzle ORM. The design emphasizes atmospheric effects, golden accent colors, and commanding typography that conveys both technical expertise and creative depth.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom "lone wolf" theme
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Session Storage**: In-memory storage (MemStorage class) with PostgreSQL option
- **API Design**: RESTful endpoints with JSON responses
- **Development**: Hot reload with Vite middleware integration

### Database Schema
- **Users Table**: Basic user authentication (id, username, password)
- **Contacts Table**: Contact form submissions (id, name, email, message, createdAt)
- **Database Provider**: Neon Database (serverless PostgreSQL)

## Key Components

### Frontend Components
1. **Hero Section**: Animated landing with typewriter effect and social links
2. **About Section**: Personal introduction with intersection observer animations
3. **Skills Section**: Technical skills with animated progress bars
4. **Projects Section**: Portfolio showcase with technology badges
5. **Creative Section**: Poetry and creative works display
6. **Contact Section**: Contact form with form validation and submission
7. **Navigation**: Responsive navigation with smooth scrolling and theme toggle
8. **Theme Provider**: Dark/light mode with system preference detection

### Backend Services
1. **Contact API**: Handles contact form submissions with validation
2. **Storage Interface**: Abstracted storage layer supporting both memory and database
3. **Error Handling**: Centralized error handling with proper HTTP status codes
4. **Request Logging**: Detailed API request logging with response capture

### Shared Components
- **Schema Definitions**: Zod schemas for type-safe validation
- **Type Definitions**: Shared TypeScript types between frontend and backend

## Data Flow

1. **Contact Form Submission**:
   - User fills contact form → React Hook Form validation → API request
   - Backend validates with Zod schema → Stores in database → Returns success response
   - Frontend shows toast notification and resets form

2. **Theme Management**:
   - User toggles theme → Context updates → localStorage persistence → CSS class application

3. **Navigation**:
   - Smooth scroll navigation between sections using intersection observers

## External Dependencies

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database toolkit with migrations

### UI & Styling
- **Radix UI**: Headless component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Build tool with HMR and optimization
- **ESBuild**: Fast bundling for production
- **TanStack Query**: Server state management
- **Zod**: Schema validation library

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds optimized React bundle to `dist/public`
- **Backend**: ESBuild bundles Express server to `dist/index.js`
- **Database**: Drizzle migrations applied via `drizzle-kit push`

### Environment Configuration
- **Development**: Uses Vite dev server with Express middleware
- **Production**: Serves static files from Express with built frontend
- **Database**: Requires `DATABASE_URL` environment variable

### Deployment Requirements
1. Node.js environment with ES module support
2. PostgreSQL database (Neon recommended)
3. Environment variables: `DATABASE_URL`, `NODE_ENV`
4. Build process: `npm run build` then `npm start`

### File Structure
```
client/          # React frontend application
server/          # Express backend application
shared/          # Shared schemas and types
migrations/      # Drizzle database migrations
dist/           # Built application output
```

The application is designed for modern deployment platforms like Replit, Vercel, or similar services that support full-stack TypeScript applications.