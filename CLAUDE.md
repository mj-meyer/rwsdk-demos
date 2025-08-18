# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a minimal RedwoodSDK starter project that creates full-stack web applications running on Cloudflare Workers. The project uses React for the frontend with server-side rendering (SSR) and TypeScript throughout.

## Development Commands

**Start development server:**
```bash
pnpm dev
```

**Build for production:**
```bash
pnpm build
```

**Type checking:**
```bash
pnpm types
# or
pnpm check  # runs generate + types
```

**Generate types (from Wrangler/Cloudflare):**
```bash
pnpm generate
```

**Deploy to Cloudflare:**
```bash
pnpm release
```

**Clean build cache:**
```bash
pnpm clean
```

**Run worker locally:**
```bash
pnpm worker:run
```

## Architecture

### Core Structure
- **`src/worker.tsx`**: Main server entry point that defines the app using `defineApp()` with middleware pipeline including routing and rendering
- **`src/client.tsx`**: Client-side hydration entry point that calls `initClient()`
- **`src/app/Document.tsx`**: HTML document wrapper component that provides the base HTML structure
- **`src/app/pages/`**: Route handler components (e.g., Home.tsx)
- **`src/app/headers.ts`**: Security headers middleware including CSP, HSTS, and other security policies

### RedwoodSDK Framework
The project uses RedwoodSDK which provides:
- Full-stack TypeScript framework
- File-based routing system
- SSR with client-side hydration
- Built-in middleware pipeline
- Cloudflare Workers runtime integration

### Key Patterns
- Pages receive `{ ctx }` prop with request context via `RequestInfo`
- Routes are defined using `route("/path", Component)` syntax
- Middleware functions use `RouteMiddleware` type and modify response headers
- Path aliases use `@/*` mapping to `./src/*`

### Deployment
Configured for Cloudflare Workers with:
- Assets binding for static files
- Node.js compatibility enabled
- Observability enabled by default
- Environment variables configured in `wrangler.jsonc`

### Important Files
- **`wrangler.jsonc`**: Cloudflare Workers configuration
- **`vite.config.mts`**: Vite build configuration with Cloudflare plugin
- **`tsconfig.json`**: TypeScript configuration with strict mode enabled