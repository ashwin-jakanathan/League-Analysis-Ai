# League Analysis AI - Frontend

## Project Structure

```
frontend/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # API endpoint for fetching player analysis
│   ├── analyze/
│   │   └── page.tsx               # Comprehensive player analysis report page
│   ├── dashboard/
│   │   └── page.tsx               # User dashboard with quick overview
│   ├── stats/
│   │   └── page.tsx               # Detailed statistics and performance metrics
│   ├── login/
│   │   └── page.tsx               # Login page
│   ├── page.tsx                   # Home page
│   └── hooks/
│       └── useAuth.ts             # Reusable authentication hook
├── .env.local                     # Environment configuration
└── ...
```

## Pages Overview

### 1. **Analyze Page** (`/analyze`)
The main analysis report page that displays comprehensive AI-generated insights about a player's League of Legends performance.

**Features:**
- Player personality profile
- Strengths and weaknesses breakdown
- Playstyle summary
- Actionable coaching tips
- Fun highlight/memorable moment
- Key statistics (win rate, total matches, main champion)

**Data Structure:**
```typescript
{
  recap: {
    personality_profile: string;
    strengths: string[];
    weaknesses: string[];
    playstyle_summary: string;
    actionable_tip: string;
    fun_highlight: string;
  },
  stats_summary: {
    most_played_champion: string;
    total_matches: number;
    win_rate: string;
  }
}
```

### 2. **Dashboard Page** (`/dashboard`)
A welcoming landing page after authentication that displays:
- User account information
- Quick call-to-action to view analysis
- Feature highlights and benefits
- Navigation to other sections

### 3. **Stats Page** (`/stats`)
Detailed statistics visualization showing:
- Win rate analysis with progress bars
- Total match count
- Main champion information
- Performance breakdown and recommendations

### 4. **API Route** (`/api/analyze`)
Backend API endpoint that:
- Accepts player PUUID
- Fetches analysis from the backend service
- Returns parsed JSON data
- Handles errors gracefully

## Authentication

The app uses cookie-based authentication with the `useAuth` hook for reusable auth logic.

### useAuth Hook
```typescript
const { userInfo, loading, error, logout } = useAuth();
```

**Returns:**
- `userInfo`: User's PUUID, gameName, and tagLine
- `loading`: Loading state
- `error`: Error message if auth fails
- `logout()`: Function to clear auth and redirect to home

## Styling

The application uses **Tailwind CSS** with:
- Dark theme (League of Legends inspired)
- Gradient backgrounds
- Color-coded sections:
  - **Emerald**: Primary/positive
  - **Blue**: Stats/information
  - **Green**: Strengths/improvements
  - **Red**: Weaknesses/warnings
  - **Yellow/Orange**: Playstyle/highlights
  - **Purple**: Personality/analysis
  - **Cyan**: Tips/coaching

## Environment Variables

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_BACKEND_URL=https://league-insights-ai.onrender.com
```

## API Integration

### Analyzing a Player

```typescript
const response = await fetch('/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ puuid: userPuuid }),
});
const analysis = await response.json();
```

The API:
1. Receives PUUID from the frontend
2. Calls the backend `/analyze` endpoint
3. Returns the analysis data with recap and stats

## Component Features

### Responsive Design
- Mobile-first approach
- Grid layouts adapt from 1 column (mobile) to 2-3 columns (desktop)
- Touch-friendly buttons and spacing

### Error Handling
- User-friendly error messages
- Automatic redirects on auth failure
- Fallback content states

### Loading States
- Loading indicators with animations
- Prevents interaction during data fetching
- Visual feedback for users

### Data Parsing
- Automatic JSON parsing of stringified recap data
- Type-safe interfaces for all data structures
- Error catching and user feedback

## Usage Flow

1. **Login** → User authenticates with Riot ID
2. **Dashboard** → Redirected to dashboard after successful login
3. **View Analysis** → User clicks to view full analysis report
4. **Statistics** → Optional: User can view detailed stats
5. **Logout** → Clear cookies and return to home

## Development

### Adding New Pages

1. Create a new folder in `app/` directory
2. Add `page.tsx` file
3. Use the `useAuth` hook for authentication
4. Follow the existing styling patterns

### Adding API Routes

1. Create folder structure in `app/api/`
2. Add `route.ts` file with `export async function POST()`
3. Handle requests and responses properly
4. Include error handling

### Styling Guidelines

- Use Tailwind classes consistently
- Maintain dark theme aesthetic
- Use appropriate colors for data types
- Ensure responsive design
- Include hover/transition effects

## Performance Considerations

- Next.js Image optimization
- Client-side data fetching to reduce load
- CSS-in-JS through Tailwind
- Minimal external dependencies
- Efficient re-renders with React hooks

## Future Enhancements

- [ ] Historical analysis tracking
- [ ] Comparative statistics
- [ ] Champion-specific insights
- [ ] Rank progression tracking
- [ ] Export analysis to PDF
- [ ] Share analysis with friends
- [ ] Dark/light mode toggle
- [ ] Multiple language support
