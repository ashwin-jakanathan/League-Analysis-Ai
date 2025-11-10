# API Documentation

## Overview

The frontend exposes Next.js API routes that act as proxies to the backend League Analysis AI service. These routes handle authentication, data transformation, and error handling.

## API Routes

### POST /api/analyze

Fetches comprehensive player analysis from the backend.

#### Request

```typescript
POST /api/analyze
Content-Type: application/json

{
  "puuid": "string"  // Required: Player UUID from Riot API
}
```

#### Response (200 OK)

```json
{
  "recap": {
    "personality_profile": "Detailed player personality description",
    "strengths": [
      "Strength 1",
      "Strength 2",
      "Strength 3"
    ],
    "weaknesses": [
      "Weakness 1",
      "Weakness 2",
      "Weakness 3"
    ],
    "playstyle_summary": "Overall playstyle analysis",
    "actionable_tip": "Specific coaching advice",
    "fun_highlight": "Memorable game moment"
  },
  "stats_summary": {
    "most_played_champion": "ChampionName",
    "total_matches": 22,
    "win_rate": "36.36"
  }
}
```

#### Error Responses

**400 Bad Request**
```json
{
  "error": "PUUID is required"
}
```

**500 Internal Server Error**
```json
{
  "error": "Failed to analyze player"
}
```

#### Implementation Details

The route (`app/api/analyze/route.ts`):
1. Validates PUUID is provided
2. Forwards request to backend URL from `NEXT_PUBLIC_BACKEND_URL`
3. Parses and returns JSON response
4. Handles and returns errors gracefully

#### Usage Example

```typescript
// Fetch player analysis
const response = await fetch('/api/analyze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ 
    puuid: 'player-uuid-here' 
  }),
});

if (!response.ok) {
  const error = await response.json();
  console.error('Analysis failed:', error.error);
  return;
}

const data = await response.json();
console.log('Player Analysis:', data);
```

## Client-Side Integration

### Analyze Page Integration

The `/analyze` page automatically:
1. Retrieves user PUUID from cookies
2. Calls `/api/analyze` endpoint
3. Parses recap JSON string
4. Displays formatted analysis

```typescript
useEffect(() => {
  const fetchAnalysis = async () => {
    if (!userInfo) return;
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ puuid: userInfo.puuid }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch analysis');
      }

      const data = await response.json();
      
      // Parse recap string if needed
      let parsedRecap = data.recap;
      if (typeof data.recap === 'string') {
        parsedRecap = JSON.parse(data.recap);
      }

      setAnalysis({
        recap: parsedRecap,
        stats_summary: data.stats_summary,
      });
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load analysis data');
    }
  };

  if (userInfo && !analysis) {
    fetchAnalysis();
  }
}, [userInfo, analysis]);
```

## Backend Communication

### Configuration

Backend URL is set via environment variable:
```env
NEXT_PUBLIC_BACKEND_URL=https://league-insights-ai.onrender.com
```

### Backend Endpoint

The frontend calls:
```
POST {BACKEND_URL}/analyze
```

### Data Format

Backend expects:
```json
{
  "puuid": "player-uuid-string"
}
```

Backend returns:
```json
{
  "recap": "{ JSON string with analysis }",
  "stats_summary": {
    "most_played_champion": "string",
    "total_matches": number,
    "win_rate": "string (percentage)"
  }
}
```

## Error Handling

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| PUUID is required | Missing PUUID in request | Ensure user is logged in |
| Failed to analyze player | Backend error | Check backend service status |
| Backend URL not configured | Missing env variable | Set NEXT_PUBLIC_BACKEND_URL |
| Network error | Connection issue | Check internet and CORS settings |

### Error Response Pattern

```json
{
  "error": "Human-readable error message"
}
```

## Rate Limiting

Currently no rate limiting is implemented. Consider adding:
- Per-user request limits
- Time-based throttling
- Request queuing

## Security Considerations

1. **PUUID Validation**: Ensure PUUID format is valid
2. **Authentication**: Always verify user cookie before processing
3. **CORS**: Enable appropriate CORS headers in Next.js config
4. **Input Sanitization**: Validate all incoming data
5. **Error Messages**: Don't expose sensitive backend details

## Monitoring

Consider adding:
- Request logging
- Error tracking (Sentry)
- Performance monitoring
- Analytics

## Future Enhancements

- [ ] Request caching
- [ ] Rate limiting per user
- [ ] Analytics integration
- [ ] A/B testing support
- [ ] Response compression
- [ ] GraphQL API option
- [ ] WebSocket support for real-time updates

## Testing

### Unit Tests

```typescript
describe('/api/analyze', () => {
  it('should return analysis for valid PUUID', async () => {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ puuid: 'valid-uuid' })
    });
    
    expect(response.status).toBe(200);
  });

  it('should reject missing PUUID', async () => {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({})
    });
    
    expect(response.status).toBe(400);
  });
});
```

### Integration Tests

Test full flow:
1. User login
2. User PUUID retrieval
3. Analysis fetch
4. Data display

## Deployment Notes

When deploying to production:

1. Set `NEXT_PUBLIC_BACKEND_URL` to production backend
2. Enable HTTPS for all requests
3. Implement request signing/tokens if needed
4. Add request logging and monitoring
5. Set up error tracking
6. Configure appropriate CORS headers

## Related Files

- `app/api/analyze/route.ts` - API route implementation
- `app/analyze/page.tsx` - Usage example
- `.env.local` - Configuration
