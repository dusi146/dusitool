import { NextResponse } from 'next/server';
import { incrementClicks } from '@/lib/db';

export async function POST(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    const newCount = await incrementClicks(id);
    return NextResponse.json({ success: true, clicks_count: newCount });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
