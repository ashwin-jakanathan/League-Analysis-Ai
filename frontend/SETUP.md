# Frontend Setup & Installation Guide

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

```bash
cd frontend
npm install
# or
yarn install
```

### Environment Setup

Create or update `.env.local`:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_BACKEND_URL=https://league-insights-ai.onrender.com
```

### Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
frontend/
├── app/
│   ├── api/                    # Next.js API routes
│   │   └── analyze/
│   │       └── route.ts        # Analysis data proxy
│   ├── analyze/
│   │   └── page.tsx            # Full analysis report
│   ├── dashboard/
│   │   └── page.tsx            # User dashboard
│   ├── stats/
│   │   └── page.tsx            # Statistics page
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── hooks/
│   │   └── useAuth.ts          # Auth hook
│   ├── page.tsx                # Home page
│   └── layout.tsx              # Root layout
├── public/                     # Static assets
├── .env.local                  # Environment variables
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript config
└── package.json
```

## Available Pages

| Route | Purpose | Auth Required |
|-------|---------|---------------|
| `/` | Home page | No |
| `/login` | Login with Riot ID | No |
| `/dashboard` | User dashboard | Yes |
| `/analyze` | Full player analysis | Yes |
| `/stats` | Statistics details | Yes |

## Features Implemented

### ✅ Player Analysis Report (`/analyze`)
Displays comprehensive AI-generated player insights:
- Personality profile
- Strengths and weaknesses
- Playstyle summary
- Actionable tips
- Memorable moments
- Key statistics

### ✅ Dashboard (`/dashboard`)
Post-login landing page with:
- Account information
- Feature overview
- Quick navigation
- CTAs to analysis

### ✅ Statistics Page (`/stats`)
Detailed stats visualization:
- Win rate with progress bar
- Total match count
- Champion information
- Performance analysis

### ✅ API Route (`/api/analyze`)
Backend proxy for:
- Forwarding analysis requests
- Data transformation
- Error handling
- Response formatting

### ✅ Authentication Hook
Reusable `useAuth()` hook for:
- User info from cookies
- Loading/error states
- Logout functionality

## Data Flow

```
Login Page
    ↓
Backend Auth (/api/auth/account)
    ↓
Dashboard (/dashboard)
    ↓
Analyze Page (/analyze)
    ├→ Fetches /api/analyze
    ├→ Fetches from backend
    └→ Displays full report
    ↓
Stats Page (/stats)
```

## Customization

### Adding New Pages

1. Create folder in `app/` (e.g., `app/new-page/`)
2. Add `page.tsx` file
3. Use `useAuth` hook for protected pages
4. Follow existing Tailwind patterns

Example:
```typescript
'use client';

import { useAuth } from '@/app/hooks/useAuth';

export default function NewPage() {
  const { userInfo, loading, error, logout } = useAuth();

  if (loading) return <LoadingScreen />;

  return (
    <main className="relative min-h-screen bg-black text-white">
      {/* Your content here */}
    </main>
  );
}
```

### Styling

The app uses Tailwind CSS with custom color scheme:
- **Primary**: Emerald (green)
- **Stats**: Blue/Purple
- **Success**: Green
- **Warning**: Yellow/Orange
- **Error**: Red
- **Info**: Cyan

## API Integration

### Fetching Analysis

```typescript
const response = await fetch('/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ puuid: userInfo.puuid }),
});

if (response.ok) {
  const data = await response.json();
  // data contains { recap, stats_summary }
}
```

### Response Format

```json
{
  "recap": {
    "personality_profile": "string",
    "strengths": ["string"],
    "weaknesses": ["string"],
    "playstyle_summary": "string",
    "actionable_tip": "string",
    "fun_highlight": "string"
  },
  "stats_summary": {
    "most_played_champion": "string",
    "total_matches": 22,
    "win_rate": "36.36"
  }
}
```

## Building for Production

```bash
npm run build
npm run start
```

Or deploy to Vercel:
```bash
npm i -g vercel
vercel
```

## Troubleshooting

### Issue: "No user information found"
**Solution**: Ensure you've logged in via the login page and cookies are enabled.

### Issue: API 500 error
**Solution**: Check that `NEXT_PUBLIC_BACKEND_URL` is correctly set and the backend service is running.

### Issue: Styles not loading
**Solution**: Ensure Tailwind CSS is properly configured and run `npm run dev` instead of direct node execution.

### Issue: TypeScript errors
**Solution**: Run `npm install` to ensure all type definitions are installed.

## Performance Tips

- Use Next.js Image component for images
- Enable compression in Next.js config
- Use dynamic imports for large components
- Implement proper error boundaries
- Minimize client-side data fetching

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

Key packages:
- `next@latest` - React framework
- `react@18+` - UI library
- `tailwindcss@latest` - Styling
- `typescript@latest` - Type safety

See `package.json` for full dependency list.

## Related Documentation

- [Frontend Features README](./README_FRONTEND.md)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hooks Documentation](https://react.dev/reference/react)
