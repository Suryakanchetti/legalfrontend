# Frontend - Legal Accounting System

React + TypeScript frontend application for the Legal Accounting System.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components (routes)
├── layouts/        # Layout components (AppLayout, etc.)
├── services/       # API services and business logic
├── hooks/          # Custom React hooks
├── contexts/       # React Context providers
├── utils/          # Utility functions and constants
└── types/          # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 20.19.0 or higher (or 22.12.0+)
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

Build for production:

```bash
npm run build
```

The production build will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_APP_NAME=Legal Accounting System
```

## API Integration

The frontend is configured to proxy API requests to the Django backend running on `http://127.0.0.1:8000`. All `/api/*` requests are automatically proxied during development.

## Path Aliases

The project uses path aliases for cleaner imports:

```typescript
import { Button } from '@/components/Button'
import { useAuth } from '@/hooks/useAuth'
import { API_ENDPOINTS } from '@/utils/constants'
```

Available aliases:
- `@/*` → `src/*`
- `@/components/*` → `src/components/*`
- `@/pages/*` → `src/pages/*`
- `@/services/*` → `src/services/*`
- `@/hooks/*` → `src/hooks/*`
- `@/utils/*` → `src/utils/*`
- `@/types/*` → `src/types/*`
- `@/contexts/*` → `src/contexts/*`
- `@/layouts/*` → `src/layouts/*`

## Development Notes

- The backend Django server should be running on port 8000
- CORS is configured in the Django backend to allow requests from `http://localhost:3000`
- JWT tokens are stored in localStorage for authentication
