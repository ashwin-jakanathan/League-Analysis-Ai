import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { riotId } = await request.json();

    if (!riotId) {
      return NextResponse.json(
        { error: 'Riot ID is required' },
        { status: 400 }
      );
    }

    // Parse Riot ID (format: "gameName#tagLine")
    const [gameName, tagLine] = riotId.split('#');
    if (!gameName || !tagLine) {
      return NextResponse.json(
        { error: 'Invalid Riot ID format. Use: PlayerName#TAG' },
        { status: 400 }
      );
    }

    // Call the Python backend to get stats and PUUID
    const backendUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/get-stats?gameName=${encodeURIComponent(gameName.trim())}&tagLine=${encodeURIComponent(tagLine.trim())}`;
    
    console.log('Backend URL:', backendUrl);
    console.log('Backend URL from env:', process.env.NEXT_PUBLIC_BACKEND_URL);

    const backendResponse = await fetch(backendUrl);

    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      console.error('Backend error response:', errorText, 'Status:', backendResponse.status);
      
      if (backendResponse.status === 404) {
        return NextResponse.json(
          { error: 'Account not found. Check your Riot ID and try again.' },
          { status: 404 }
        );
      }
      
      let errorData;
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { error: errorText };
      }
      
      return NextResponse.json(
        { error: errorData.error || 'Failed to fetch account data' },
        { status: backendResponse.status }
      );
    }

    const accountData = await backendResponse.json();
    console.log('Backend response:', accountData);

    // Extract puuid from backend response
    const puuid = accountData.puuid;
    if (!puuid) {
      return NextResponse.json(
        { error: 'PUUID not found in account data' },
        { status: 500 }
      );
    }

    // Create response with account data
    const response = NextResponse.json({ 
      success: true,
      puuid: accountData.puuid,
      gameName: accountData.gameName,
      tagLine: accountData.tagLine,
      stats: accountData, // Include full stats from backend
    });

    // Log the data we received
    console.log('Account data from backend:', accountData);

    // Store account info in a non-httpOnly cookie so client can access it
    response.cookies.set('user_info', JSON.stringify({
      puuid: accountData.puuid,
      gameName: accountData.gameName,
      tagLine: accountData.tagLine,
    }), {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Account lookup error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch account data' },
      { status: 500 }
    );
  }
}

