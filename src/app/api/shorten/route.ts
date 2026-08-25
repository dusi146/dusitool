import { NextResponse } from 'next/server';

const LINK4M_API_KEY = process.env.LINK4M_API_KEY || process.env.NEXT_PUBLIC_LINK4M_API_KEY || '6a6842d3213c22654b09ede1';
const LINK4M_ENDPOINT = 'https://link4m.co/api-shorten/v2';

// In-memory server cache
const serverCache = new Map<string, string>();

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 });
    }

    // Check server memory cache
    if (serverCache.has(url)) {
      return NextResponse.json({
        success: true,
        original_url: url,
        shortened_url: serverCache.get(url),
        cached: true,
      });
    }

    // Call Link4M API
    const targetApi = `${LINK4M_ENDPOINT}?api=${LINK4M_API_KEY}&url=${encodeURIComponent(url)}`;
    const response = await fetch(targetApi, {
      method: 'GET',
      headers: {
        'User-Agent': 'dusiTool-Hub/1.0',
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.warn('Link4M API returned non-OK status:', response.status);
      return NextResponse.json({
        success: false,
        original_url: url,
        shortened_url: url,
        fallback: true,
      });
    }

    const data = await response.json();

    if (data.status === 'success' && data.shortenedUrl) {
      serverCache.set(url, data.shortenedUrl);
      return NextResponse.json({
        success: true,
        original_url: url,
        shortened_url: data.shortenedUrl,
        cached: false,
      });
    } else {
      console.warn('Link4M API error response:', data);
      return NextResponse.json({
        success: false,
        original_url: url,
        shortened_url: url,
        fallback: true,
        message: data.message || 'Unknown API response',
      });
    }
  } catch (error: any) {
    console.error('Error in /api/shorten:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
