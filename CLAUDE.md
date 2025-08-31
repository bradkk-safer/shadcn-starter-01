# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture

This is a **shadcn/ui monorepo** built with:
- **Turborepo** for build orchestration and caching
- **pnpm workspaces** for dependency management
- **Next.js** app in `apps/web/`
- **Shared UI package** in `packages/ui/` containing all shadcn/ui components

### Monorepo Structure
```
apps/
  web/                    # Next.js application
packages/
  ui/                     # shadcn/ui components package (@workspace/ui)
  eslint-config/          # Shared ESLint configuration
  typescript-config/      # Shared TypeScript configuration
```

### shadcn/ui Integration
- The `packages/ui/` contains all shadcn/ui components built with Radix UI primitives
- Components are exported from `@workspace/ui/components/*` and used in the web app
- All shadcn/ui components should be added using the CLI: `pnpm dlx shadcn@latest add <component> -c apps/web`
- This automatically places components in `packages/ui/src/components/` and updates the web app's components.json

## Commands

### Development
```bash
pnpm dev              # Start all apps in development mode
pnpm dev --filter=web # Start only the web app
```

### Building
```bash
pnpm build            # Build all packages and apps
pnpm build --filter=web # Build only the web app
```

### Code Quality
```bash
pnpm lint             # Lint all packages
pnpm lint --filter=web # Lint only the web app
pnpm typecheck        # Type check (available in web app)
pnpm format           # Format all code with Prettier
```

### Adding shadcn/ui Components
```bash
# Add components from the root directory
pnpm dlx shadcn@latest add button -c apps/web
pnpm dlx shadcn@latest add card dialog -c apps/web

# Components will be automatically placed in packages/ui/src/components/
# and can be imported as: import { Button } from "@workspace/ui/components/button"
```

## Package Dependencies
- Components in `packages/ui/` export via path mapping in package.json exports field
- The web app consumes UI components via `@workspace/ui` workspace dependency
- Tailwind CSS configuration is set up to work across the monorepo structure